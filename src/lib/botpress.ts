/**
 * Botpress Webchat bridge (v5 inject.js) — loading, lifecycle, launcher
 * binding and opening the chat from our own UI.
 *
 * How v5 decides where the chat lives (from the bot's `init` configuration):
 * - `toggleChatId` (Chat Launcher = Custom element): Botpress binds the click
 *   of the page element with that id to toggle its floating window. If the
 *   element doesn't exist, nothing is bound/rendered → `open()` silently does
 *   nothing. → Our floating launcher IS that element (id set before init).
 * - `embeddedChatId` (Chat interface = Embedded): the chat mounts into the
 *   element with that id. → We expose a host inside our own panel and give it
 *   that id right before init.
 *
 * We intercept `botpress.init` (from the config script) to read the real ids,
 * so nothing has to be duplicated in env vars.
 *
 * Opening is "Botpress first, us second": a launcher click lets Botpress'
 * own toggle listener act; only if no `webchat:opened/closed` follows do we
 * call `toggle()` ourselves. Every programmatic open is verified (event or
 * visible UI); otherwise callers get their fallback and the console explains.
 */
import type { BotpressInitOptions } from "@/types/botpress";

type Status = "idle" | "loading" | "initialized" | "failed";
type Mode = "unknown" | "floating" | "embedded";

/** Default ids (dashboard defaults). Real values are read from `init`. */
export const DEFAULT_TOGGLE_ID = process.env.NEXT_PUBLIC_BOTPRESS_TOGGLE_ID || "bp-toggle-chat";

const INIT_TIMEOUT_MS = 15_000;
const BOTPRESS_REACT_MS = 350; // time Botpress' own click listener gets before we act
const VERIFY_MS = 2_500;
const LOG = "[FixIt Bot]";
const debug = process.env.NODE_ENV !== "production";
const log = (...args: unknown[]) => debug && console.info(LOG, ...args);

let status: Status = "idle";
let mode: Mode = "unknown";
let ready = false; // webchat:ready fired → sendMessage usable
let isOpen = false; // tracked from webchat:opened/closed
let lastToggleEventAt = 0; // time of the last opened/closed event
let pendingText: string | null = null;
let pendingOpen = false;
let pendingFallbacks: Array<() => void> = [];
let loadPromise: Promise<boolean> | null = null;

let launcherEl: HTMLElement | null = null;
let embedHostEl: HTMLElement | null = null;

export const getBotStatus = () => status;
export const getBotMode = () => mode;

/* ------------------------------------------------------- element registry */

/** Called by FloatingAiHelper (ref callback): our launcher becomes the Custom element. */
export function registerLauncher(el: HTMLElement | null) {
  launcherEl = el;
}

/** Called by BotpressWebchat (ref callback): host for Embedded mode. */
export function registerEmbedHost(el: HTMLElement | null) {
  embedHostEl = el;
}

/* ------------------------------------------------ panel store (embedded) */

let panelOpen = false;
const panelListeners = new Set<() => void>();
export function subscribePanel(listener: () => void) {
  panelListeners.add(listener);
  return () => panelListeners.delete(listener);
}
export const getPanelOpen = () => panelOpen;
export const getPanelOpenServer = () => false;
function setPanelOpen(open: boolean) {
  if (panelOpen === open) return;
  panelOpen = open;
  panelListeners.forEach((l) => l());
}

/** Close button / Escape in our panel. */
export function closeBot() {
  setPanelOpen(false);
  try {
    window.botpress?.close?.();
  } catch {
    /* ignore */
  }
}

/* ---------------------------------------------------------------- helpers */

function loadScript(src: string, id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null;
    if (existing?.dataset.loaded === "true") return resolve();
    const el = existing ?? Object.assign(document.createElement("script"), { id, src, async: true });
    el.addEventListener(
      "load",
      () => {
        el.dataset.loaded = "true";
        resolve();
      },
      { once: true },
    );
    el.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
    if (!existing) document.body.appendChild(el);
  });
}

function sendNow(text: string) {
  try {
    Promise.resolve(window.botpress?.sendMessage?.(text)).catch((err) => console.warn(LOG, "sendMessage failed", err));
  } catch (err) {
    console.warn(LOG, "sendMessage failed", err);
  }
}

function fail(reason: string) {
  status = "failed";
  console.warn(
    LOG,
    `${reason}\n→ Check NEXT_PUBLIC_BOTPRESS_CONFIG_URL is the SECOND <script> src from Botpress → Webchat → Embed Code, ` +
      "that the bot is published, and that this domain is allowed. Falling back to the built-in help.",
  );
  const fallbacks = pendingFallbacks;
  pendingFallbacks = [];
  pendingOpen = false;
  pendingText = null;
  fallbacks.forEach((fn) => fn());
}

/** Something visible from Botpress (embedded host content or a floating container/iframe). */
function chatUiVisible(): boolean {
  if (mode === "embedded") return Boolean(embedHostEl && (embedHostEl.childElementCount > 0 || embedHostEl.shadowRoot));
  return Array.from(
    document.querySelectorAll<HTMLElement>('iframe, .bpWebchat, .bpContainer, [class^="bp"], [class*=" bp"]'),
  ).some((el) => !(embedHostEl && embedHostEl.contains(el)) && el.getClientRects().length > 0);
}

/**
 * Make sure the elements Botpress looks for exist BEFORE init runs.
 * Uses the ids from the bot's real configuration.
 */
function prepareDom(options: BotpressInitOptions) {
  const cfg = options?.configuration ?? {};
  const toggleId = cfg.toggleChatId;
  const embeddedId = cfg.embeddedChatId;

  if (embeddedId) {
    mode = "embedded";
    if (!document.getElementById(embeddedId) && embedHostEl) embedHostEl.id = embeddedId;
    if (!document.getElementById(embeddedId)) console.warn(LOG, `Embedded mode: no element #${embeddedId} to mount into.`);
  } else {
    mode = "floating";
  }

  if (toggleId && !document.getElementById(toggleId) && launcherEl) {
    launcherEl.id = toggleId; // our launcher becomes Botpress' Custom element
  }
  log("init config →", { mode, toggleChatId: toggleId ?? null, embeddedChatId: embeddedId ?? null });
}

/** Wrap `botpress.init` (called by the config script) to read ids and prepare the DOM first. */
function interceptInit() {
  const bp = window.botpress;
  if (!bp?.init) return;
  const original = bp.init.bind(bp);
  try {
    bp.init = (options: BotpressInitOptions) => {
      try {
        prepareDom(options);
      } catch (err) {
        console.warn(LOG, "prepareDom failed", err);
      }
      return original(options);
    };
  } catch {
    // Non-writable init: fall back to dashboard default id on the launcher.
    if (launcherEl && !document.getElementById(DEFAULT_TOGGLE_ID)) launcherEl.id = DEFAULT_TOGGLE_ID;
    mode = "floating";
  }
}

/* -------------------------------------------------------------- lifecycle */

function subscribe() {
  const bp = window.botpress;
  if (!bp) return;
  bp.on("webchat:initialized", () => {
    if (status === "initialized") return;
    status = "initialized";
    log("initialized");
    if (pendingOpen) {
      const fallbacks = pendingFallbacks;
      pendingOpen = false;
      pendingFallbacks = [];
      openAndVerify(fallbacks);
    }
  });
  bp.on("webchat:ready", () => {
    ready = true;
    log("ready");
    if (pendingText) {
      const text = pendingText;
      pendingText = null;
      sendNow(text);
    }
  });
  bp.on("webchat:opened", () => {
    isOpen = true;
    lastToggleEventAt = Date.now();
    if (mode === "embedded") setPanelOpen(true);
  });
  bp.on("webchat:closed", () => {
    isOpen = false;
    lastToggleEventAt = Date.now();
    if (mode === "embedded") setPanelOpen(false);
  });
  bp.on("error", (e) => console.warn(LOG, "webchat error", e));
}

/**
 * inject.js → subscribe + intercept init → config script (calls init).
 * Idempotent (StrictMode / Fast Refresh / navigations).
 */
export function loadBotpress(injectUrl?: string, configUrl?: string): Promise<boolean> {
  if (loadPromise) return loadPromise;
  if (!injectUrl || !configUrl) {
    log("disabled (NEXT_PUBLIC_BOTPRESS_* not set)");
    return (loadPromise = Promise.resolve(false));
  }
  status = "loading";

  loadPromise = (async () => {
    try {
      await loadScript(injectUrl, "botpress-inject");
      if (!window.botpress?.on) throw new Error("inject.js loaded but window.botpress.on is missing");

      const configAlreadyLoaded = document.getElementById("botpress-config")?.dataset.loaded === "true";
      subscribe();
      if (configAlreadyLoaded && typeof window.botpress.open === "function") {
        status = "initialized"; // HMR: init already happened in a previous module instance
        if (mode === "unknown") mode = "floating";
        return true;
      }
      interceptInit();

      await loadScript(configUrl, "botpress-config");
      log("config loaded, waiting for webchat:initialized…");

      return await new Promise<boolean>((resolve) => {
        const started = Date.now();
        const tick = () => {
          if (status === "initialized") return resolve(true);
          if (Date.now() - started > INIT_TIMEOUT_MS) {
            fail(`webchat:initialized not received within ${INIT_TIMEOUT_MS / 1000}s.`);
            return resolve(false);
          }
          setTimeout(tick, 100);
        };
        tick();
      });
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
      return false;
    }
  })();

  return loadPromise;
}

/* ---------------------------------------------------------------- opening */

function verifyOpened(since: number, fallbacks: Array<() => void>) {
  setTimeout(() => {
    if ((isOpen && lastToggleEventAt >= since) || chatUiVisible()) return;
    console.warn(
      LOG,
      `open() was called but the chat did not open (mode: ${mode}).\n` +
        "→ Floating + Custom element: the launcher must carry the dashboard's Element Selector id (done automatically from init). " +
        "→ Embedded: the Element ID must exist on the page. Re-publish Webchat after changing Deploy Settings. Showing the built-in help.",
    );
    fallbacks.forEach((fn) => fn());
  }, VERIFY_MS);
}

function openAndVerify(fallbacks: Array<() => void>) {
  const since = Date.now();
  if (mode === "embedded") setPanelOpen(true);
  try {
    window.botpress?.open?.();
  } catch (err) {
    console.warn(LOG, "open() threw", err);
  }
  verifyOpened(since, fallbacks);
}

/**
 * Floating launcher click. The launcher is Botpress' Custom element, so
 * Botpress usually toggles on its own; we only step in if it didn't react.
 * Returns false when the bot is unavailable (caller shows its fallback).
 */
export function onLauncherClick(onFallback?: () => void): boolean {
  if (typeof window === "undefined") return false;
  const fallbacks = onFallback ? [onFallback] : [];

  if (status === "loading") {
    pendingOpen = true;
    pendingFallbacks.push(...fallbacks);
    log("launcher click queued until initialized");
    return true;
  }
  if (status !== "initialized") return false;

  const clickedAt = Date.now();
  const wasOpen = isOpen || panelOpen;
  setTimeout(() => {
    if (lastToggleEventAt >= clickedAt) return; // Botpress handled the click
    if (wasOpen) {
      closeBot();
      return;
    }
    openAndVerify(fallbacks);
  }, BOTPRESS_REACT_MS);
  return true;
}

interface AskOptions {
  /** Run if the chat can't be shown (load/init failure or nothing opened). */
  onFallback?: () => void;
}

/**
 * Open the chat from any button, optionally asking `text` on the user's behalf.
 * Returns true when the bot handles it (now or once initialized); false when
 * disabled/failed so the caller runs its own fallback.
 */
export function askBot(text?: string, { onFallback }: AskOptions = {}): boolean {
  if (typeof window === "undefined") return false;
  const fallbacks = onFallback ? [onFallback] : [];

  if (status === "initialized") {
    if (!isOpen) openAndVerify(fallbacks);
    if (text) {
      if (ready) sendNow(text);
      else pendingText = text; // flushed on webchat:ready (first open)
    }
    return true;
  }

  if (status === "loading") {
    pendingOpen = true;
    if (text) pendingText = text;
    pendingFallbacks.push(...fallbacks);
    log("queued until initialized", text ?? "");
    return true;
  }

  return false;
}

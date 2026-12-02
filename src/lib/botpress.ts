/**
 * Botpress Webchat v5 bridge — verified against the live inject.js 5.0.9.
 *
 * How v5 shows the chat (Chat Launcher = Custom element, `toggleChatId`):
 *   on init, Botpress looks for `document.getElementById(toggleChatId)`.
 *   No element → it mounts NOTHING and `open()` only flips an internal state.
 *   Element present → it mounts the chat into `#fab-root` and binds that
 *   element's click to `toggle()`. A MutationObserver re-checks, so the
 *   element may appear after init.
 * → Our floating launcher carries that id (FloatingAiHelper), and we make
 *   sure it matches `botpress.configuration.toggleChatId` after init.
 *
 * Other v5 facts this file relies on:
 * - `window.botpress` properties are read-only (no monkey-patching).
 * - `webchat:opened/closed/ready` are NOT emitted for programmatic open();
 *   use `botpress.state` ("initial" | "opened" | "closed") instead.
 * - `sendMessage` silently does nothing until `botpress.conversationId`
 *   exists (created after the chat opens) → we wait for it before sending.
 */

type Status = "idle" | "loading" | "initialized" | "failed";

/** Dashboard default for "Element Selector". The live value is read from Botpress after init. */
export const DEFAULT_TOGGLE_ID = process.env.NEXT_PUBLIC_BOTPRESS_TOGGLE_ID || "bp-toggle-chat";

const INIT_TIMEOUT_MS = 15_000;
const MOUNT_TIMEOUT_MS = 3_000;
const CONVERSATION_TIMEOUT_MS = 12_000;
const BOTPRESS_REACT_MS = 300; // Botpress' own click listener toggles first
const LOG = "[FixIt Bot]";
const debug = process.env.NODE_ENV !== "production";
const log = (...args: unknown[]) => debug && console.info(LOG, ...args);

let status: Status = "idle";
let loadPromise: Promise<boolean> | null = null;
let launcherEl: HTMLElement | null = null;
let pendingOpen = false;
let pendingText: string | null = null;
let pendingFallbacks: Array<() => void> = [];
/** `state` captured BEFORE Botpress' own click listener runs (React's onClick fires after it). */
let stateBeforeClick: string | undefined;
let captureBound = false;

export const getBotStatus = () => status;

/** FloatingAiHelper registers its launcher button (it is Botpress' toggle element). */
export function registerLauncher(el: HTMLElement | null) {
  launcherEl = el;
  if (!captureBound && typeof window !== "undefined") {
    captureBound = true;
    window.addEventListener(
      "click",
      (e) => {
        if (launcherEl && e.target instanceof Node && launcherEl.contains(e.target)) stateBeforeClick = bp()?.state;
      },
      { capture: true },
    );
  }
  if (status === "initialized") ensureToggleElement();
}

/* ---------------------------------------------------------------- helpers */

const bp = () => (typeof window !== "undefined" ? window.botpress : undefined);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function waitFor(check: () => boolean, timeoutMs: number, stepMs = 100): Promise<boolean> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (check()) return true;
    await sleep(stepMs);
  }
  return check();
}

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

/** The chat UI has been mounted by Botpress (#fab-root, or #webchat-root when embedded). */
function isMounted(): boolean {
  const b = bp();
  return Boolean(
    document.getElementById(b?.fabId || "fab-root") || document.getElementById(b?.webchatId || "webchat-root"),
  );
}

/** Give our launcher the configured toggle id so Botpress mounts + binds to it. */
function ensureToggleElement() {
  const cfg = bp()?.configuration ?? {};
  if (cfg.embeddedChatId) {
    if (!document.getElementById(cfg.embeddedChatId))
      console.warn(
        LOG,
        `Webchat is set to "Embedded" (#${cfg.embeddedChatId}) but this site uses the floating launcher. ` +
          'In Botpress → Webchat → Deploy Settings choose Chat Launcher "Custom element", then Publish.',
      );
    return;
  }
  const id = cfg.toggleChatId;
  if (!id) return; // default bubble mode: Botpress renders its own launcher
  if (!document.getElementById(id) && launcherEl) {
    launcherEl.id = id;
    log(`launcher bound as Botpress toggle element #${id}`);
  }
}

function fail(reason: string) {
  status = "failed";
  console.warn(
    LOG,
    `${reason}\n→ Check NEXT_PUBLIC_BOTPRESS_INJECT_URL / NEXT_PUBLIC_BOTPRESS_CONFIG_URL (both <script> src from ` +
      "Botpress → Webchat → Embed Code), that the bot is published, and the browser console/network for blocked requests. " +
      "Falling back to the built-in help.",
  );
  const fallbacks = pendingFallbacks;
  pendingFallbacks = [];
  pendingOpen = false;
  pendingText = null;
  fallbacks.forEach((fn) => fn());
}

/** Send once a conversation exists (v5 ignores sendMessage before that). */
async function sendWhenReady(text: string) {
  const ok = await waitFor(() => Boolean(bp()?.conversationId), CONVERSATION_TIMEOUT_MS, 200);
  if (!ok) {
    console.warn(LOG, "No conversation was created — message not sent:", text);
    return;
  }
  try {
    await bp()?.sendMessage?.(text);
    log("sent:", text);
  } catch (err) {
    console.warn(LOG, "sendMessage failed", err);
  }
}

/** Ensure the UI is mounted, open it, verify, optionally send `text`. */
async function openChat(text: string | null, fallbacks: Array<() => void>) {
  ensureToggleElement();
  const mounted = await waitFor(isMounted, MOUNT_TIMEOUT_MS);
  if (!mounted) {
    const id = bp()?.configuration?.toggleChatId ?? DEFAULT_TOGGLE_ID;
    console.warn(
      LOG,
      `Botpress is initialised but its UI is not mounted (no #fab-root). ` +
        `It mounts only when an element #${id} exists on the page — check the launcher has that id. Showing the built-in help.`,
    );
    fallbacks.forEach((fn) => fn());
    return;
  }
  if (bp()?.state !== "opened") bp()?.open?.();
  if (text) await sendWhenReady(text);
}

/* -------------------------------------------------------------- lifecycle */

function onInitialized() {
  if (status === "initialized") return;
  status = "initialized";
  log(`initialized (v${bp()?.version ?? "?"}, toggleChatId: ${bp()?.configuration?.toggleChatId ?? "none"})`);
  ensureToggleElement();
  if (pendingOpen) {
    const text = pendingText;
    const fallbacks = pendingFallbacks;
    pendingOpen = false;
    pendingText = null;
    pendingFallbacks = [];
    void openChat(text, fallbacks);
  }
}

/**
 * inject.js → config script (calls `botpress.init`) → wait for `initialized`.
 * Idempotent (StrictMode / Fast Refresh / client navigations).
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
      const b = bp();
      if (!b?.on) throw new Error("inject.js loaded but window.botpress is missing");
      b.on("webchat:initialized", onInitialized); // emitted by v5 when init finishes
      b.on("error", (e) => console.warn(LOG, "webchat error", e));

      if (b.initialized) {
        onInitialized(); // already initialised (e.g. Fast Refresh)
        return true;
      }
      await loadScript(configUrl, "botpress-config");
      log("config loaded, waiting for init…");

      // Event OR the read-only `initialized` flag — whichever comes first.
      const ok = await waitFor(() => status === "initialized" || Boolean(bp()?.initialized), INIT_TIMEOUT_MS);
      if (!ok) {
        fail(`Botpress did not initialise within ${INIT_TIMEOUT_MS / 1000}s.`);
        return false;
      }
      onInitialized();
      return true;
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
      return false;
    }
  })();

  return loadPromise;
}

/* ------------------------------------------------------------- public API */

/**
 * Floating launcher click. The launcher is Botpress' toggle element, so
 * Botpress' own listener toggles it; we only act if `state` didn't change
 * (e.g. the listener wasn't bound yet). Returns false when unavailable.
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

  const before = stateBeforeClick ?? bp()?.state;
  stateBeforeClick = undefined;
  setTimeout(() => {
    if (bp()?.state !== before) return; // Botpress handled the click
    if (before === "opened") bp()?.close?.();
    else void openChat(null, fallbacks);
  }, BOTPRESS_REACT_MS);
  return true;
}

/**
 * Open the chat from any button, optionally asking `text` on the user's
 * behalf. Returns true when Botpress handles it (now or once initialized);
 * false when disabled/failed so the caller runs its own fallback.
 */
export function askBot(text?: string, { onFallback }: { onFallback?: () => void } = {}): boolean {
  if (typeof window === "undefined") return false;
  const fallbacks = onFallback ? [onFallback] : [];

  if (status === "initialized") {
    void openChat(text ?? null, fallbacks);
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

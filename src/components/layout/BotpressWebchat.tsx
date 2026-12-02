"use client";

import { useEffect, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import {
  closeBot,
  getPanelOpen,
  getPanelOpenServer,
  loadBotpress,
  registerEmbedHost,
  subscribePanel,
} from "@/lib/botpress";
import { cn } from "@/lib/utils";

/** Both URLs come from Botpress → Webchat → Embed Code (see README). */
const INJECT_URL = process.env.NEXT_PUBLIC_BOTPRESS_INJECT_URL;
const CONFIG_URL = process.env.NEXT_PUBLIC_BOTPRESS_CONFIG_URL;
export const BOTPRESS_ENABLED = Boolean(INJECT_URL && CONFIG_URL);

/**
 * Starts the Botpress loader once and renders a hidden panel whose body is
 * the mount point for Chat interface = "Embedded" (its id is assigned from the
 * bot's `embeddedChatId` right before init — see lib/botpress.ts).
 * With the default Floating interface the panel simply never opens.
 */
export function BotpressWebchat() {
  const open = useSyncExternalStore(subscribePanel, getPanelOpen, getPanelOpenServer);

  useEffect(() => {
    void loadBotpress(INJECT_URL, CONFIG_URL);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBot();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!BOTPRESS_ENABLED) return null;

  return (
    <section
      role="dialog"
      aria-label="محادثة مساعد FixIt الذكي"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed right-4 bottom-24 z-[60] flex h-[min(40rem,calc(100dvh-8rem))] w-[min(25rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-raised transition-[opacity,transform,visibility] duration-200 sm:right-6 sm:bottom-28 print:hidden",
        // visibility/opacity (not display:none) so an embedded chat can mount while hidden
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0",
      )}
    >
      <header className="flex shrink-0 items-center justify-between gap-3 bg-navy-800 px-4 py-3 text-white">
        <p className="text-sm font-bold">مساعد FixIt الذكي</p>
        <button
          type="button"
          onClick={closeBot}
          aria-label="إغلاق المحادثة"
          className="grid size-8 place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>
      <div ref={registerEmbedHost} className="relative min-h-0 flex-1 [&>*]:h-full! [&>*]:w-full!" />
    </section>
  );
}

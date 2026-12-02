"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bot, ChevronLeft, X } from "lucide-react";
import { quickDiagnoses } from "@/data/services";
import { routes } from "@/data/site";
import { askBot, DEFAULT_TOGGLE_ID, onLauncherClick, registerLauncher } from "@/lib/botpress";
import { BOTPRESS_ENABLED } from "./BotpressWebchat";
import Link from "next/link";

/**
 * Floating "مساعد FixIt الذكي" launcher (bottom-right, as in the mockups).
 * - Botpress loaded → the launcher opens the Botpress agent directly.
 * - Botpress not configured → opens a small built-in panel with quick
 *   questions and a link to the contact page.
 */
export function FloatingAiHelper() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // Physical `right` on purpose: the mockups pin it bottom-right regardless of direction.
    <div className="fixed right-4 bottom-4 z-50 print:hidden flex flex-col gap-3 ltr:items-end rtl:items-start sm:right-6 sm:bottom-6">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="مساعد FixIt الذكي"
          className="w-[min(20rem,calc(100vw-2rem))] origin-bottom-right animate-[fade-in_.18s_ease-out] rounded-2xl border border-line bg-surface p-4 shadow-raised"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="font-bold text-ink">أهلاً! إيه المشكلة؟</p>
              <p className="mt-1 text-xs leading-6 text-muted">
                اختر عَرَضاً شائعاً أو صف العطل بكلماتك، وهنرشح لك الخطوة الصح.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق المساعد"
              className="grid size-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-subtle"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <ul className="space-y-2">
            {quickDiagnoses.map((q) => (
              <li key={q}>
                <Link
                  href={routes.contact}
                  onClick={(e) => {
                    if (askBot(q, { onFallback: () => router.push(routes.contact) })) {
                      e.preventDefault();
                      setOpen(false);
                    }
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl bg-subtle px-3 py-2.5 text-sm text-body transition-colors hover:bg-mint-100 hover:text-ink"
                >
                  {q}
                  <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        ref={(el) => {
          triggerRef.current = el;
          registerLauncher(el);
        }}
        // Botpress binds its Custom-element toggle to this id (real id is
        // re-applied from the bot's init config if it differs).
        id={BOTPRESS_ENABLED ? DEFAULT_TOGGLE_ID : undefined}
        type="button"
        onClick={() => {
          // This button is Botpress' "Custom element" (toggleChatId), so Botpress
          // toggles on its own; onLauncherClick only steps in if it doesn't.
          // Built-in panel when the bot is unavailable or fails.
          if (onLauncherClick(() => setOpen(true))) setOpen(false);
          else setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label="مساعد FixIt الذكي — تشخيص فوري للأعطال"
        className="group flex items-center gap-3 rounded-full bg-navy-800 p-2 sm:pe-5 text-white shadow-raised ring-4 ring-white/70 transition-colors hover:bg-navy-700"
      >
        <span className="grid size-10 place-items-center rounded-full bg-mint-300 text-navy-900 transition-transform group-hover:scale-105">
          <Bot aria-hidden="true" className="size-5" />
        </span>
        {/* Text collapses on phones so the launcher never covers content */}
        <span aria-hidden="true" className="hidden flex-col text-start leading-tight sm:flex">
          <span className="text-sm font-bold">مساعد FixIt الذكي</span>
          <span className="text-[11px] text-white/70">تشخيص فوري للأعطال</span>
        </span>
      </button>
    </div>
  );
}

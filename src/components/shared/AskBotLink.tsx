"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { askBot } from "@/lib/botpress";
import { routes } from "@/data/site";

type AskBotLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  /** Question sent to the bot on the user's behalf (optional). */
  question?: string;
  /** Where to go when Botpress is unavailable. */
  fallbackHref?: string;
};

/**
 * Progressive-enhancement link: opens the Botpress chat (and asks `question`)
 * when the bot is available; otherwise — or if it fails while still loading —
 * navigates to `fallbackHref`.
 */
export function AskBotLink({ question, fallbackHref = routes.contact, onClick, ...props }: AskBotLinkProps) {
  const router = useRouter();
  return (
    <Link
      href={fallbackHref}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (askBot(question, { onFallback: () => router.push(fallbackHref) })) e.preventDefault();
      }}
      {...props}
    />
  );
}

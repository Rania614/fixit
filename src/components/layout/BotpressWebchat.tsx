"use client";

import { useEffect } from "react";
import { loadBotpress } from "@/lib/botpress";

/** Both URLs come from Botpress → Webchat → Embed Code (see README). */
const INJECT_URL = process.env.NEXT_PUBLIC_BOTPRESS_INJECT_URL;
const CONFIG_URL = process.env.NEXT_PUBLIC_BOTPRESS_CONFIG_URL;
export const BOTPRESS_ENABLED = Boolean(INJECT_URL && CONFIG_URL);

/**
 * Starts the Botpress v5 loader once on the client. Botpress renders its own
 * chat window (into #fab-root) as soon as the toggle element exists — our
 * floating launcher in FloatingAiHelper — so this component renders nothing.
 */
export function BotpressWebchat() {
  useEffect(() => {
    void loadBotpress(INJECT_URL, CONFIG_URL);
  }, []);
  return null;
}

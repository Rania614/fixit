/**
 * Minimal typing for the Botpress Webchat global (v5 inject.js; same public
 * surface as v3). Only what this app uses is declared.
 *
 * Lifecycle:
 * - inject.js              → `window.botpress` with `on`, `init` (+ internals)
 * - config script          → `botpress.init({ botId, clientId, configuration })`
 * - `webchat:initialized`  → `open/close/toggle` usable
 * - `webchat:ready`        → first open; `sendMessage` usable
 *
 * Relevant `configuration` keys (Deploy Settings in the dashboard):
 * - `toggleChatId`   — Chat Launcher = Custom element: id of the page element
 *                      whose click toggles the chat (e.g. "bp-toggle-chat").
 * - `embeddedChatId` — Chat interface = Embedded: id of the page element the
 *                      chat mounts into.
 */
export {};

export type BotpressEvent =
  | "webchat:initialized"
  | "webchat:ready"
  | "webchat:opened"
  | "webchat:closed"
  | "conversation"
  | "message"
  | "error"
  | "customEvent"
  | "*";

export interface BotpressInitOptions {
  botId?: string;
  clientId?: string;
  selector?: string;
  configuration?: {
    toggleChatId?: string;
    embeddedChatId?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

declare global {
  interface Window {
    botpress?: {
      on: (event: BotpressEvent, handler: (payload?: unknown) => void) => (() => void) | void;
      init?: (options: BotpressInitOptions) => unknown;
      open?: () => void;
      close?: () => void;
      toggle?: () => void;
      sendMessage?: (text: string) => Promise<void> | void;
    };
  }
}

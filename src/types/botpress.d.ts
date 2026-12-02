/**
 * Typing for the Botpress Webchat v5 global (`window.botpress`, inject.js 5.0.x).
 * Verified against the live 5.0.9 bundle:
 * - all properties are defined with `writable: false` (don't patch them);
 * - `init` (called by the bot's config script) sets `initialized = true`;
 * - with `configuration.toggleChatId`, the UI mounts into `#fab-root` ONLY once
 *   an element with that id exists (re-checked via MutationObserver), and that
 *   element's click toggles the chat;
 * - `open/close/toggle` only change `state` ("initial" | "opened" | "closed");
 * - `sendMessage` is a no-op until `conversationId` exists.
 */
export {};

export type BotpressState = "initial" | "opened" | "closed";

export interface BotpressConfiguration {
  toggleChatId?: string;
  embeddedChatId?: string;
  [key: string]: unknown;
}

export interface BotpressInitOptions {
  botId?: string;
  clientId?: string;
  configuration?: BotpressConfiguration;
  [key: string]: unknown;
}

export interface BotpressWebchat {
  readonly initialized?: boolean;
  readonly version?: string;
  readonly state?: BotpressState;
  readonly conversationId?: string;
  readonly configuration?: BotpressConfiguration;
  /** Id of the element the floating/toggle UI mounts into ("fab-root"). */
  readonly fabId?: string;
  /** Id of the embedded UI root ("webchat-root"). */
  readonly webchatId?: string;
  on: (event: string, handler: (payload?: unknown) => void) => (() => void) | void;
  init?: (options: BotpressInitOptions) => unknown;
  open?: () => void;
  close?: () => void;
  toggle?: () => void;
  sendMessage?: (text: string) => Promise<void> | void;
}

declare global {
  interface Window {
    botpress?: BotpressWebchat;
  }
}

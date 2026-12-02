/**
 * Remembers the last request submitted in this browser tab so /track-order can
 * show it until the orders API exists (Phase 3). sessionStorage may be
 * unavailable (privacy mode, sandboxed previews), so every access is guarded.
 */
const KEY = "fixit:recent-order";

export interface RecentOrder {
  id: string;
  phone: string;
  deviceLabel: string;
  issue: string;
  districtId: string;
  address: string;
}

export function saveRecentOrder(order: RecentOrder) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    /* storage unavailable — tracking falls back to the demo order */
  }
}

/* ---- useSyncExternalStore adapters (server snapshot is always null) ---- */
export const subscribeRecentOrder = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};
export const getRecentOrderSnapshot = (): string | null => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};
export const getRecentOrderServerSnapshot = (): string | null => null;

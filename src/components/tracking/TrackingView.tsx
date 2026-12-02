"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { SlidersHorizontal } from "lucide-react";
import { DEMO_ORDER_ID, DEMO_PHONE, demoOrders, demoStateLabels, findOrder } from "@/data/orderTracking";
import {
  getRecentOrderServerSnapshot,
  getRecentOrderSnapshot,
  subscribeRecentOrder,
  type RecentOrder,
} from "@/lib/recentOrder";
import { normalizeDigits, validateMobile } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { DemoOrderState, TrackedOrder } from "@/types";
import { OrderOverview } from "./OrderOverview";
import { RepairTimeline } from "./RepairTimeline";
import { TrackingSearch } from "./TrackingSearch";
import { CostBreakdown, TechnicianCard, VisitLocationCard } from "./TrackingSidebar";

/**
 * Resolve an order: the demo order, or the request just submitted from the
 * wizard in this browser tab (shown at the "new" stage).
 */
function resolveOrder(id: string, phone: string, recent: RecentOrder | null): TrackedOrder | null {
  const found = findOrder(id, phone);
  if (found) return found;
  if (recent && recent.id === id.trim().toUpperCase() && recent.phone === normalizeDigits(phone)) {
    const base = demoOrders.new;
    return {
      ...base,
      id: recent.id,
      phone: recent.phone,
      device: { ...base.device, name: recent.deviceLabel || base.device.name, issue: recent.issue || "بانتظار التشخيص" },
      location: { ...base.location, districtId: recent.districtId, address: recent.address || "تسليم في الورشة" },
      timeline: base.timeline.map((s, i) => (i === 0 ? { ...s, description: s.description.replace(DEMO_ORDER_ID, recent.id) } : s)),
    };
  }
  return null;
}

/** Container: search state, demo-state switcher and the resolved order. */
export function TrackingView({ initialId, initialPhone }: { initialId?: string; initialPhone?: string }) {
  // Read the wizard's last order from sessionStorage without a hydration mismatch
  // (server snapshot is null; the client re-renders with the stored value).
  const recentRaw = useSyncExternalStore(subscribeRecentOrder, getRecentOrderSnapshot, getRecentOrderServerSnapshot);
  const recent = useMemo<RecentOrder | null>(() => {
    try {
      return recentRaw ? (JSON.parse(recentRaw) as RecentOrder) : null;
    } catch {
      return null;
    }
  }, [recentRaw]);

  /** Order picked by a search or the demo switcher; null = use the URL/default order. */
  const [selected, setSelected] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fromUrl = initialId && initialPhone ? resolveOrder(initialId, initialPhone, recent) : demoOrders.repairing;
  const order = selected ?? fromUrl;
  const urlNotFound = !selected && !fromUrl;
  const isDemo = order?.id === DEMO_ORDER_ID;

  const search = (id: string, phone: string) => {
    if (!id.trim()) return setError("أدخل رقم طلب الإصلاح (مثال: ASW-4829)");
    const phoneError = validateMobile(phone);
    if (phoneError) return setError(phoneError);
    const found = resolveOrder(id, phone, recent);
    setError(found ? null : "لم نعثر على طلب بهذه البيانات — تأكد من رقم الطلب والموبايل المسجل، أو تواصل مع الدعم.");
    if (found) setSelected(found);
  };

  return (
    <>
      <TrackingSearch
        defaultId={initialId ?? DEMO_ORDER_ID}
        defaultPhone={initialPhone ?? DEMO_PHONE}
        error={error ?? (urlNotFound ? "لم نعثر على هذا الطلب — تأكد من البيانات أو جرّب الطلب التجريبي ASW-4829." : null)}
        onSearch={search}
      />

      {/* Demo switcher — only for the sample order */}
      {isDemo && order && (
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-canvas-alt p-3 sm:flex-row sm:items-center sm:justify-between sm:ps-5 print:hidden">
          <p id="demo-states" className="flex items-center gap-2 text-sm font-bold text-ink">
            <SlidersHorizontal aria-hidden="true" className="size-4 text-teal-600" />
            معاينة حالات الطلب التجريبية:
          </p>
          <div role="radiogroup" aria-labelledby="demo-states" className="scrollbar-none flex gap-2 overflow-x-auto">
            {(Object.keys(demoStateLabels) as DemoOrderState[]).map((s) => {
              const active = order.state === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelected(demoOrders[s])}
                  className={cn(
                    "h-10 shrink-0 rounded-xl px-4 text-sm font-medium whitespace-nowrap transition-colors",
                    active ? "bg-navy-800 font-semibold text-white" : "bg-surface text-body hover:bg-mint-50",
                  )}
                >
                  {demoStateLabels[s]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {order && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          <div className="min-w-0 space-y-6">
            <OrderOverview key={`${order.id}-${order.state}`} order={order} />
            <RepairTimeline steps={order.timeline} />
          </div>
          <aside aria-label="الفني والموقع والتكلفة" className="space-y-6">
            <TechnicianCard order={order} />
            <VisitLocationCard order={order} />
            <CostBreakdown order={order} />
          </aside>
        </div>
      )}
    </>
  );
}

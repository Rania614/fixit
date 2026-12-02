import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackingView } from "@/components/tracking/TrackingView";
import { TrackingGuarantees } from "@/components/tracking/TrackingGuarantees";

export const metadata: Metadata = {
  title: "تتبع مسار صيانة جهازك",
  description: "تابع حالة طلب الإصلاح لحظة بلحظة: الفني المعين، موعد الزيارة، المسار الزمني، وتفاصيل التكلفة الاسترشادية.",
};

/** /track-order — lookup by order ID + phone (supports ?id=&phone= from the wizard). */
export default function TrackOrderPage(props: PageProps<"/track-order">) {
  return (
    <div className="container-page space-y-10 py-8 sm:py-10">
      <div>
        <Suspense fallback={<TrackingSkeleton />}>
          <ResolvedTracking searchParams={props.searchParams} />
        </Suspense>
      </div>
      <TrackingGuarantees />
    </div>
  );
}

async function ResolvedTracking({ searchParams }: { searchParams: PageProps<"/track-order">["searchParams"] }) {
  const sp = await searchParams;
  const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return <TrackingView initialId={pick(sp.id)} initialPhone={pick(sp.phone)} />;
}

function TrackingSkeleton() {
  return (
    <div aria-busy="true" aria-label="جاري تحميل بيانات الطلب" className="animate-pulse space-y-8">
      <div className="h-72 rounded-[1.5rem] bg-navy-800/90" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="h-[600px] rounded-[var(--radius-card)] bg-surface shadow-card" />
        <div className="h-[600px] rounded-[var(--radius-card)] bg-surface shadow-card" />
      </div>
    </div>
  );
}

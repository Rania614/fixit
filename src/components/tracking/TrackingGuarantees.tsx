import { ShieldCheck } from "lucide-react";
import { trackingGuarantees } from "@/data/orderTracking";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "ضمانات FixIt Aswan لخدمة آمنة وعادلة" — 3 guarantee cards. */
export function TrackingGuarantees() {
  return (
    <section
      aria-labelledby="guarantees-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-8 print:hidden"
    >
      <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-teal-700">
        <ShieldCheck aria-hidden="true" className="size-3.5" />
        ميثاق حماية العميل بأسوان
      </span>
      <SectionHeader
        id="guarantees-title"
        size="sm"
        title={
          <>
            ضمانات <span dir="ltr">FixIt Aswan</span> لخدمة آمنة وعادلة
          </>
        }
        description="نضمن لك حماية كاملة لحقوقك وخصوصية منزلك طوال فترة الإصلاح وما بعدها، مع تغطية شاملة لقطع الغيار."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {trackingGuarantees.map((g) => (
          <li key={g.title} className="rounded-2xl bg-canvas-alt p-6">
            <IconTile name={g.icon} tone={g.tone} />
            <h3 className="mt-5 text-lg font-bold">{g.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{g.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

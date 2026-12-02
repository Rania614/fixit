import { Eye, MessagesSquare, ReceiptText, ShieldCheck, UserCheck } from "lucide-react";
import { getService } from "@/data/services";
import { matchTechnicians } from "@/data/technicians";
import { getDistrict } from "@/data/districts";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import type { Estimate, RepairRequestData } from "@/types";
import { Icon } from "@/components/ui/Icon";

/** "ملخص التقدير الاسترشادي" — recalculates live from the wizard state. */
export function EstimateSummary({ estimate, data }: { estimate: Estimate; data: RepairRequestData }) {
  const service = data.serviceSlug ? getService(data.serviceSlug) : undefined;
  const hasDevice = Boolean(service);

  return (
    <section
      aria-labelledby="estimate-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-sky-100 text-sky-600">
            <ReceiptText aria-hidden="true" className="size-5" />
          </span>
          <h2 id="estimate-title" className="text-lg leading-snug font-bold">
            ملخص التقدير الاسترشادي
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700">
          <Eye aria-hidden="true" className="size-3.5" />
          شفافية 100%
        </span>
      </div>

      {/* Selected device */}
      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-canvas-alt p-3.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-navy-800 shadow-card">
          <Icon name={service?.icon ?? "wrench"} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs text-muted">الجهاز المحدد:</p>
          <p className={cn("truncate text-sm font-bold", hasDevice ? "text-ink" : "text-muted")}>
            {estimate.deviceLabel}
          </p>
        </div>
      </div>

      {/* Lines */}
      <dl className="mt-4 space-y-3 text-xs">
        {estimate.lines.map((l) => (
          <div key={l.label} className="flex items-baseline justify-between gap-3">
            <dt className="text-muted">{l.label}</dt>
            <dd
              className={cn(
                "shrink-0 font-bold tabular-nums",
                l.emphasis === "teal" ? "text-teal-600" : "text-ink",
              )}
            >
              {l.original && <s className="me-1.5 font-normal text-muted">{l.original}</s>}
              {l.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Total */}
      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-canvas-alt p-4" aria-live="polite">
        <div>
          <p className="text-sm font-semibold text-ink">التقدير الاسترشادي الإجمالي</p>
          <p className="text-xs text-teal-700">سعر تقريبي قبل الفحص الميداني</p>
        </div>
        <p className="shrink-0 text-xl font-bold text-navy-800 tabular-nums" dir="ltr">
          {hasDevice ? (
            <>
              {estimate.min} - {estimate.max} <span className="text-xs font-semibold">ج.م</span>
            </>
          ) : (
            <span className="text-sm text-muted">—</span>
          )}
        </p>
      </div>

      {/* Warranty */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-mint-100 p-4">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-teal-700" />
        <div>
          <p className="text-sm font-bold text-teal-700">شهادة ضمان معتمدة ومسجلة</p>
          <p className="text-xs text-teal-700/80 tabular-nums">
            ضمان {estimate.warrantyDays} يوماً على قطع الغيار والصيانة
          </p>
        </div>
      </div>

      <AvailableTechnicians district={data.district} serviceSlug={data.serviceSlug || undefined} />
    </section>
  );
}

/** "فنيو أسوان المتاحون في نطاقك الآن" — filtered by district + chosen service. */
function AvailableTechnicians({ district, serviceSlug }: { district: string; serviceSlug?: string }) {
  const list = matchTechnicians(district, serviceSlug, 2);
  const districtName = getDistrict(district)?.name ?? "أسوان";

  return (
    <div className="mt-4 rounded-2xl bg-canvas-alt p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
        <UserCheck aria-hidden="true" className="size-4 text-teal-600" />
        فنيو أسوان المتاحون في نطاقك الآن:
      </p>
      {list.length === 0 ? (
        <p className="text-xs leading-6 text-muted">
          لا يوجد فني متخصص متاح حالياً في {districtName} — سنحوّل طلبك لأقرب ورشة معتمدة خلال 30 دقيقة.
        </p>
      ) : (
        <ul className="space-y-3">
          {list.map((t) => (
            <li key={t.id} className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white">
                {t.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-ink">{t.name}</p>
                <p className="text-xs text-muted tabular-nums">
                  تقييم {t.rating} ★ ({t.completedJobs} عملية إصلاح)
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold",
                  t.availableNow ? "bg-mint-300 text-teal-700" : "bg-subtle text-muted",
                )}
              >
                {t.availableNow ? "متاح الآن" : "مشغول حالياً"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** "تحتاج مساعدة بالحجز؟" support box. */
export function SupportBox() {
  return (
    <section
      aria-labelledby="support-box-title"
      className="flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4 shadow-card"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-300/70 text-teal-700">
          <MessagesSquare aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="support-box-title" className="text-sm font-bold">
            تحتاج مساعدة بالحجز؟
          </h2>
          <p className="text-xs text-muted">تواصل مع مسؤول دعم أسوان</p>
        </div>
      </div>
      <a
        href={site.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 shrink-0 items-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
      >
        محادثة فورية
      </a>
    </section>
  );
}

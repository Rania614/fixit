import { BadgeCheck, IdCard, MessageSquareText, Navigation, Phone } from "lucide-react";
import { districts } from "@/data/districts";
import { site } from "@/data/site";
import { formatEGP } from "@/lib/utils";
import type { TrackedOrder } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { RatingPill } from "@/components/ui/RatingPill";
import { AswanMap } from "@/components/shared/AswanMap";

/** "الفني المسؤول عن الزيارة" */
export function TechnicianCard({ order }: { order: TrackedOrder }) {
  const t = order.technician;
  return (
    <section aria-labelledby="tech-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h2 id="tech-title" className="text-base font-bold">
          الفني المسؤول عن الزيارة
        </h2>
        {t.verified && (
          <span className="rounded-full bg-mint-300/70 px-2.5 py-1 text-[11px] font-semibold text-teal-700">هوية مفحوصة</span>
        )}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div className="relative shrink-0">
          <ImageSlot
            {...t.photo}
            aspect="aspect-square"
            sizes="64px"
            className="size-16 rounded-2xl"
            placeholder={<span aria-hidden="true" className="relative text-lg font-bold text-navy-800">{t.initials}</span>}
          />
          {t.availableNow && (
            <span aria-label="متصل الآن" className="absolute -end-1 -bottom-1 size-4 rounded-full bg-teal-600 ring-2 ring-white" />
          )}
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-lg font-bold text-ink">
            {t.name}
            {t.verified && <BadgeCheck aria-label="فني معتمد" className="size-4 shrink-0 text-teal-600" />}
          </p>
          <p className="text-xs text-muted tabular-nums">
            {t.title} • {t.yearsExperience} سنة خبرة
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted">
            <RatingPill rating={t.rating} />
            <span className="font-bold text-ink tabular-nums">{t.rating}</span>
            <span className="tabular-nums">({t.completedJobs} إصلاح بأسوان)</span>
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 print:hidden">
        <ButtonLink href={`tel:${site.hotlineTel}`} icon={<Phone aria-hidden="true" className="size-4" />}>
          اتصال مباشر
        </ButtonLink>
        <ButtonLink
          href={site.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          variant="mint"
          icon={<MessageSquareText aria-hidden="true" className="size-4" />}
        >
          محادثة فورية
        </ButtonLink>
      </div>

      <p className="mt-4 flex items-start gap-3 rounded-xl bg-canvas-alt p-4 text-xs leading-6 text-muted">
        <IdCard aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-600" />
        الفني معتمد ومفحوص جنائياً وفنياً ضمن مبادرة كوادر الصيانة الذكية تحت إشراف FixIt أسوان.
      </p>
    </section>
  );
}

/** "الموقع الميداني للزيارة" — map with the order's district pin + vehicle info. */
export function VisitLocationCard({ order }: { order: TrackedOrder }) {
  const pin = districts.filter((d) => d.id === order.location.districtId);
  const enRoute = order.state === "repairing";

  return (
    <section aria-labelledby="visit-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h2 id="visit-title" className="flex items-center gap-2 text-base font-bold">
          <Navigation aria-hidden="true" className="size-4 text-navy-800" />
          الموقع الميداني للزيارة
        </h2>
        <span className="text-xs font-semibold text-teal-700 tabular-nums">
          {enRoute ? `وصول متوقع ${order.eta}` : order.eta}
        </span>
      </div>

      <div className="relative mt-4">
        <AswanMap districts={pin} selectedId={order.location.districtId} className="aspect-[4/3] w-full" />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur">
          <span className="flex items-center gap-2 text-xs font-bold text-ink">
            <span aria-hidden="true" className={enRoute ? "size-2 animate-pulse rounded-full bg-teal-600" : "size-2 rounded-full bg-muted"} />
            {enRoute ? "المسار نشط على الخريطة" : "موقع الزيارة"}
          </span>
          <span className="truncate text-[11px] text-muted">{order.location.area}</span>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div>
          <dt className="text-muted">رقم ترخيص السيارة:</dt>
          <dd className="font-bold text-ink tabular-nums">{order.vehicle.plate}</dd>
        </div>
        <div>
          <dt className="text-muted">طراز السيارة:</dt>
          <dd className="font-bold text-ink">{order.vehicle.model}</dd>
        </div>
      </dl>
    </section>
  );
}

/** "تفاصيل التكلفة الاسترشادية" */
export function CostBreakdown({ order }: { order: TrackedOrder }) {
  const total = order.costs.reduce((sum, c) => sum + c.amount, 0);
  return (
    <section aria-labelledby="cost-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h2 id="cost-title" className="text-base font-bold">
          تفاصيل التكلفة الاسترشادية
        </h2>
        <span className="rounded-md bg-subtle px-2 py-1 text-[11px] text-muted">تسعير شفاف</span>
      </div>
      <dl className="mt-4 space-y-3 text-sm">
        {order.costs.map((c) => (
          <div key={c.label} className="flex items-baseline justify-between gap-3">
            <dt className="text-muted">{c.label}</dt>
            <dd className="shrink-0 font-bold text-ink tabular-nums">{formatEGP(c.amount)}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
          <dt className="text-lg font-bold text-ink">
            {order.state === "completed" ? "الإجمالي المسدد" : "الإجمالي التقديري"}
          </dt>
          <dd className="text-xl font-bold text-navy-800 tabular-nums">{formatEGP(total)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-[11px] leading-5 text-muted">
        * لا يتم دفع أي مبالغ إضافية دون موافقتك المسبقة عبر المنصة وبإيصال دفع إلكتروني رسمي.
      </p>
    </section>
  );
}

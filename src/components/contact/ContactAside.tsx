import { CircleCheck, Clock, Hammer, MapPin, Network, UserPlus } from "lucide-react";
import { contactChannels, partnerPerks, workingHours } from "@/data/contact";
import { districts } from "@/data/districts";
import { routes } from "@/data/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { AswanMap } from "@/components/shared/AswanMap";

const toneClasses = {
  sky: "bg-sky-100 text-sky-600",
  mint: "bg-mint-300/70 text-teal-700",
  neutral: "bg-subtle text-navy-800",
};

/** "مقرنا وخطوط الدعم" — hotline, WhatsApp, HQ address and working hours. */
export function SupportChannelsCard() {
  return (
    <section
      aria-labelledby="channels-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7"
    >
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-teal-600">بيانات التواصل المباشر</p>
          <h2 id="channels-title" className="mt-1 text-xl font-bold sm:text-2xl">
            مقرنا وخطوط الدعم
          </h2>
        </div>
        <Network aria-hidden="true" className="size-7 text-navy-800" />
      </div>

      <ul className="space-y-3">
        {contactChannels.map((c) => (
          <li key={c.label} className="flex items-start gap-3 rounded-2xl bg-canvas-alt p-4">
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", toneClasses[c.tone])}>
              <Icon name={c.icon} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted">{c.label}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                {c.lines.map((l, i) => {
                  const cls = cn(
                    "text-sm",
                    l.emphasis ? "font-bold text-ink" : "font-semibold text-body",
                    c.icon === "message" && "text-base text-teal-700",
                    l.ltr && "tabular-nums",
                  );
                  return (
                    <span key={l.text} className="inline-flex items-center gap-3">
                      {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />}
                      {l.href ? (
                        <a
                          href={l.href}
                          dir={l.ltr ? "ltr" : undefined}
                          className={cn(cls, "hover:text-teal-600")}
                          {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {l.text}
                        </a>
                      ) : (
                        <span className={cls}>{l.text}</span>
                      )}
                    </span>
                  );
                })}
              </p>
              {c.note && <p className="mt-1 text-xs text-muted">{c.note}</p>}
            </div>
          </li>
        ))}

        {/* Working hours */}
        <li className="flex items-start gap-3 rounded-2xl bg-canvas-alt p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-subtle text-navy-800">
            <Clock aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted">ساعات العمل والزيارات المنزلية</p>
            <dl className="mt-1.5 space-y-1.5 text-sm">
              {workingHours.map((h) => (
                <div key={h.days} className="flex flex-wrap items-center justify-between gap-x-3">
                  <dt className="font-bold text-ink">{h.days}:</dt>
                  <dd className="font-semibold text-danger-800 tabular-nums">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      </ul>
    </section>
  );
}

/** "خريطة التواجد الميداني" — compact map with a coverage pill. */
export function FieldPresenceMap() {
  const centers = districts.filter((d) => d.coverage !== "on-demand").length;
  return (
    <section aria-labelledby="presence-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="presence-title" className="text-sm font-bold">
          خريطة التواجد الميداني
        </h2>
        <span className="inline-flex items-center gap-1 text-xs text-teal-700">
          <MapPin aria-hidden="true" className="size-3.5" />
          <span className="tabular-nums">مراكز التوزيع ({centers})</span>
        </span>
      </div>
      <div className="relative">
        <AswanMap districts={districts} compact className="aspect-[16/9] w-full" />
        <span className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold whitespace-nowrap text-ink shadow-card">
          <MapPin aria-hidden="true" className="size-3.5 text-teal-600" />
          تغطية شاملة لكل مراكز وقرى أسوان
        </span>
      </div>
    </section>
  );
}

/** Dark recruitment card for workshops / technicians. */
export function PartnerCard() {
  return (
    <section
      aria-labelledby="partner-title"
      className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy-800 p-6 text-white shadow-raised sm:p-7"
    >
      <div aria-hidden="true" className="absolute -start-16 -bottom-16 -z-10 size-56 rounded-full bg-teal-500/25 blur-2xl" />
      <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-300 px-3 py-1 text-xs font-semibold text-navy-900">
        <Hammer aria-hidden="true" className="size-3.5" />
        فرص نمو للفنيين
      </span>
      <h2 id="partner-title" className="mt-4 text-xl leading-snug font-bold text-white sm:text-2xl">
        صاحب ورشة أو فني محترف في أسوان؟
      </h2>
      <p className="mt-3 text-sm leading-7 text-white/75">
        انضم لشبكة FixIt Aswan المعتمدة، وضاعف دخلك الشهري عبر استقبال طلبات إصلاح يومية مؤكدة من أهالي منطقتك مع ضمان
        مستحقاتك فوراً.
      </p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {partnerPerks.map((p) => (
          <li key={p} className="flex items-start gap-2 font-semibold">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-mint-300" />
            {p}
          </li>
        ))}
      </ul>
      <ButtonLink
        href={routes.joinTechnician}
        variant="mint"
        fullWidth
        size="lg"
        className="mt-6"
        icon={<UserPlus aria-hidden="true" className="size-4" />}
      >
        انضم كفني معتمد الآن
      </ButtonLink>
    </section>
  );
}

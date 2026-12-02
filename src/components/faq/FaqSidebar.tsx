import { CalendarPlus, Download, FileText, ShieldCheck } from "lucide-react";
import { customerGuide, faqTrust } from "@/data/faqs";
import { routes } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Circular progress ring (pure SVG, no JS). */
function ProgressRing({ value, size = 88 }: { value: number; size?: number }) {
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--color-teal-600)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value / 100)}
      />
    </svg>
  );
}

/** "مؤشرات الثقة والجودة" */
export function TrustMetricsCard() {
  return (
    <section aria-labelledby="trust-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="trust-title" className="text-lg font-bold">
          مؤشرات الثقة والجودة
        </h2>
        <span className="rounded-full bg-mint-300/70 px-2.5 py-1 text-[11px] font-semibold text-teal-700 tabular-nums">
          {faqTrust.badge}
        </span>
      </div>
      <p className="mt-2 text-sm leading-7 text-muted">بيانات آنية تعكس معدلات نجاح الإصلاح ورضا الأهالي عبر مراكز المحافظة الخمسة.</p>

      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-canvas-alt p-4">
        <div className="relative shrink-0">
          <ProgressRing value={faqTrust.firstVisitFix} />
          <span className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-navy-800 tabular-nums" dir="ltr">
              {faqTrust.firstVisitFix}%
            </span>
            <span className="text-[10px] text-muted">من الزيارة 1</span>
          </span>
        </div>
        <div>
          <p className="text-sm font-bold text-ink">إصلاح فوري بالمنزل</p>
          <p className="mt-1 text-xs leading-5 text-muted">تم حل العطل دون الحاجة لنقل الجهاز لخارج المنزل</p>
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-3">
        {faqTrust.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse rounded-2xl bg-canvas-alt p-4">
            <dt className="mt-1 text-xs text-muted">{m.label}</dt>
            <dd className="text-2xl font-bold text-navy-800 tabular-nums" dir="ltr">
              <span className="block text-end">{m.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** "فنيين معتمدين من قلب أسوان" */
export function CertifiedTechniciansCard() {
  return (
    <section aria-labelledby="certified-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6">
      <h2 id="certified-title" className="flex items-center gap-3 text-lg font-bold">
        <span className="grid size-9 place-items-center rounded-lg bg-mint-300/70 text-teal-700">
          <ShieldCheck aria-hidden="true" className="size-5" />
        </span>
        فنيين معتمدين من قلب أسوان
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        فريق عمل محلي يعرف طبيعة المناخ الأسواني وتأثير درجات الحرارة المرتفعة على أداء أجهزة التكييف ووحدات التبريد
        المنزلية.
      </p>
      <ImageSlot
        slot="faq-certified-technician"
        alt="فني FixIt معتمد يحمل جهاز قياس ضغط الفريون داخل ورشة تكييف في أسوان"
        aspect="aspect-[16/9]"
        sizes="380px"
        className="mt-4 rounded-2xl"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
        <p className="absolute inset-x-4 bottom-3 text-sm font-bold text-white">ضمان سلامة الأجهزة وقطع الغيار الأصلية</p>
      </ImageSlot>
      <ButtonLink
        href={routes.request}
        fullWidth
        className="mt-4"
        icon={<CalendarPlus aria-hidden="true" className="size-4" />}
      >
        احجز موعد فحص فوري الآن
      </ButtonLink>
    </section>
  );
}

/** Navy download card for the customer rights & warranty PDF. */
export function GuideDownloadCard() {
  return (
    <a
      href={customerGuide.href}
      download={customerGuide.fileName}
      className="group flex items-center gap-4 rounded-[var(--radius-card)] bg-navy-700 p-5 text-white shadow-raised transition-colors hover:bg-navy-800"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10">
        <FileText aria-hidden="true" className="size-6 text-mint-300" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{customerGuide.title}</span>
        <span className="block text-xs text-white/70">{customerGuide.subtitle}</span>
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900/60 transition-transform group-hover:translate-y-0.5">
        <Download aria-hidden="true" className="size-5" />
        <span className="sr-only">تحميل الملف</span>
      </span>
    </a>
  );
}

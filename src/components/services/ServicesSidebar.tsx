import { Bot, ChevronLeft, Headset, Map as MapIcon, MapPin, MessageSquareText, Sparkles } from "lucide-react";
import { districts } from "@/data/districts";
import { quickDiagnoses } from "@/data/services";
import { site } from "@/data/site";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { AskBotLink } from "@/components/shared/AskBotLink";
import { cn } from "@/lib/utils";
import { AswanMap } from "@/components/shared/AswanMap";

/** Navy "مش عارف المشكلة فين بالضبط؟" AI diagnosis card. */
export function AiDiagnosisCard() {
  return (
    <section
      aria-labelledby="ai-card-title"
      className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy-800 p-6 text-white shadow-raised"
    >
      <div
        aria-hidden="true"
        className="absolute -end-16 -top-16 -z-10 size-48 rounded-full bg-teal-500/25 blur-2xl"
      />
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-mint-300">
        <Sparkles aria-hidden="true" className="size-3.5" />
        تشخيص ذكي فوري
      </span>
      <h2 id="ai-card-title" className="mt-4 text-xl leading-snug font-bold text-white">
        مش عارف المشكلة فين بالضبط؟
      </h2>
      <p className="mt-2 text-sm leading-7 text-white/75">
        دع مساعد FixIt الذكي يحلل صوت العطل أو وصف المشكلة ليحدد لك القطعة التالفة والتكلفة
        التقديرية بدقة.
      </p>

      <div className="mt-5 rounded-2xl bg-white/5 p-3">
        <p className="mb-2 px-1 text-xs font-medium text-white/70">أكثر التشخيصات السريعة شيوعاً:</p>
        <ul className="space-y-2">
          {quickDiagnoses.map((q) => (
            <li key={q}>
              <AskBotLink
                question={q}
                className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm transition-colors hover:bg-white/15"
              >
                {q}
                <ChevronLeft aria-hidden="true" className="size-4 shrink-0 opacity-70" />
              </AskBotLink>
            </li>
          ))}
        </ul>
      </div>

      <AskBotLink className={cn(buttonClasses({ variant: "mint", fullWidth: true }), "mt-5")}>
        <Bot aria-hidden="true" className="size-4" />
        ابدأ الفحص بالذكاء الاصطناعي
      </AskBotLink>
    </section>
  );
}

/** "سرعة التغطية الميدانية" — compact map + ETA per district. */
export function CoverageWidget() {
  const rows = districts.filter((d) => d.coverage !== "on-demand").slice(0, 4);
  const coveredCount = districts.filter((d) => d.coverage !== "on-demand").length;

  return (
    <section
      aria-labelledby="coverage-widget-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-subtle text-teal-600">
          <MapIcon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="coverage-widget-title" className="text-base font-bold">
            سرعة التغطية الميدانية
          </h2>
          <p className="text-xs text-muted">معدلات وصول الفنيين حسب المركز</p>
        </div>
      </div>

      <div className="relative mt-4">
        <AswanMap districts={districts} compact className="aspect-[16/9] w-full" />
        <span className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-ink shadow-card">
          <MapPin aria-hidden="true" className="size-3.5 text-danger-600" />
          تغطية شاملة لـ {coveredCount} مراكز
        </span>
      </div>

      <ul className="mt-4 space-y-2.5 text-xs">
        {rows.map((d) => (
          <li key={d.id} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-body">
              <span aria-hidden="true" className="size-2 rounded-full bg-teal-600" />
              {d.name}
            </span>
            <span className="text-muted">{d.eta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Customer support card. */
export function SupportCard() {
  return (
    <section
      aria-labelledby="support-title"
      className="rounded-[var(--radius-card)] border border-line bg-canvas-alt p-5"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-subtle text-navy-800">
          <Headset aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="support-title" className="text-base font-bold">
            خدمة العملاء والدعم المباشر
          </h2>
          <p className="text-xs text-muted">{site.supportHours}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-7 text-muted">
        هل لديك استفسار عن جهاز غير مدرج أو تحتاج مساعدة في حجز ورشة قريبة منك؟
      </p>
      <ButtonLink
        href="/contact"
        variant="outline"
        fullWidth
        className="mt-4"
        icon={<MessageSquareText aria-hidden="true" className="size-4" />}
      >
        تحدث مع ممثل الخدمة
      </ButtonLink>
    </section>
  );
}

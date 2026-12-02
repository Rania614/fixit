import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { qualityJourney } from "@/data/services";
import { cn } from "@/lib/utils";

/** "كيف تضمن منصة FixIt جودة الخدمة وأمان الأسعار؟" — 4-step strip at the end of the catalog. */
export function QualityJourney() {
  return (
    <section
      aria-labelledby="quality-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-teal-600">رحلة إصلاح سلسة وواضحة</p>
          <h2 id="quality-title" className="mt-1 text-lg font-bold sm:text-xl">
            كيف تضمن منصة FixIt جودة الخدمة وأمان الأسعار؟
          </h2>
        </div>
        <Link
          href="/warranty"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-teal-600"
        >
          عن وثيقة الأمان وضمان الفحص
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {qualityJourney.map((step) => (
          <li key={step.number} className="rounded-2xl bg-canvas-alt p-4">
            <span
              className={cn(
                "grid size-8 place-items-center rounded-lg text-sm font-bold tabular-nums",
                step.tone === "sky" ? "bg-sky-100 text-sky-600" : "bg-mint-300 text-teal-700",
              )}
            >
              {step.number}
            </span>
            <h3 className="mt-3 text-sm font-bold">{step.title}</h3>
            <p className="mt-1.5 text-xs leading-6 text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

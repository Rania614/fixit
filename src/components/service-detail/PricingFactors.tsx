import type { PricingFactor } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "العوامل المحددة للتكلفة النهائية للإصلاح" — 4 numbered factor cards. */
export function PricingFactors({ factors }: { factors: PricingFactor[] }) {
  return (
    <section aria-labelledby="factors-title">
      <SectionHeader
        id="factors-title"
        eyebrow="معايير التسعير الشفاف"
        title="العوامل المحددة للتكلفة النهائية للإصلاح"
        size="sm"
      />
      <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {factors.map((f, i) => (
          <li
            key={f.title}
            className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card"
          >
            <span className="text-lg font-bold text-teal-600 tabular-nums" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-base leading-snug font-bold">{f.title}</h3>
            <p className="mt-2 text-xs leading-6 text-muted">{f.description}</p>
            <p className="mt-auto flex items-center gap-1.5 border-t border-line pt-4 text-xs font-medium text-navy-800">
              <Icon name={f.footnoteIcon} className="size-4 shrink-0" />
              {f.footnote}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

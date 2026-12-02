"use client";

import { useState } from "react";
import { Check, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RepairOption } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * "خيارات الإصلاح المتاحة" — selectable option cards.
 * Built on native radio inputs (keyboard arrows work out of the box);
 * the whole card is the label.
 */
export function RepairOptions({ options }: { options: RepairOption[] }) {
  const [selected, setSelected] = useState(options[0]?.id);

  return (
    <section aria-labelledby="options-title">
      <SectionHeader
        id="options-title"
        eyebrow="حلول تناسب ميزانيتك"
        title={
          <>
            خيارات الإصلاح المتاحة في ورش <span dir="ltr">FixIt</span> أسوان
          </>
        }
        size="sm"
      />
      <fieldset>
        <legend className="sr-only">اختر خيار الإصلاح</legend>
        <div className="grid gap-4 md:grid-cols-2">
          {options.map((opt) => {
            const active = opt.id === selected;
            return (
              <label
                key={opt.id}
                className={cn(
                  "relative flex cursor-pointer flex-col rounded-[var(--radius-card)] border bg-surface p-5 shadow-card transition-[border-color,box-shadow] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-600 sm:p-6",
                  active ? "border-navy-800 ring-1 ring-navy-800" : "border-line hover:border-line-strong",
                )}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="repair-option"
                    value={opt.id}
                    checked={active}
                    onChange={() => setSelected(opt.id)}
                    className="mt-1.5 size-4 shrink-0 accent-navy-800"
                  />
                  <span className="flex-1 text-base leading-snug font-bold text-ink">{opt.title}</span>
                  <span
                    className={cn(
                      "max-w-[9rem] shrink-0 rounded-2xl px-3 py-1 text-center text-[11px] leading-5 font-semibold",
                      opt.badgeTone === "mint" ? "bg-mint-300 text-teal-700" : "bg-sky-100 text-sky-600",
                    )}
                  >
                    {opt.badge}
                  </span>
                </div>
                <p className="mt-3 border-b border-line pb-4 text-sm leading-7 text-muted">
                  {opt.description}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {opt.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-body">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal-600" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-start gap-2 font-semibold text-navy-800">
                    <Tag aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                    <span className="tabular-nums">{opt.costNote}</span>
                  </li>
                </ul>
              </label>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}

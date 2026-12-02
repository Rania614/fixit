"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { coverageLabels, districts } from "@/data/districts";
import { cn } from "@/lib/utils";
import type { CoverageLevel, District } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AswanMap } from "@/components/shared/AswanMap";

const coverageStyles: Record<CoverageLevel, string> = {
  full: "bg-mint-300 text-teal-700",
  active: "bg-mint-100 text-teal-700",
  "on-demand": "bg-subtle text-muted",
};

/**
 * "خدماتنا في كل أنحاء محافظة أسوان"
 * Container component: owns the selected district and syncs the map pins
 * with the district cards (selecting either highlights both).
 */
export function CoverageSection() {
  const [selectedId, setSelectedId] = useState<District["id"]>(districts[0].id);
  const selected = districts.find((d) => d.id === selectedId) ?? districts[0];

  return (
    <section aria-labelledby="coverage-title" className="bg-canvas-alt py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          id="coverage-title"
          eyebrow="الانتشار الجغرافي"
          title="خدماتنا في كل أنحاء محافظة أسوان"
          aside={
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2.5 rounded-full bg-teal-600" />
              </span>
              خدمة فورية ومتابعة لقطاعي الجنوب والشمال
            </span>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* Map card */}
          <div className="relative">
            <AswanMap
              districts={districts}
              selectedId={selectedId}
              onSelect={setSelectedId}
              className="aspect-[4/3] w-full shadow-card lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
            <div
              className="pointer-events-none absolute inset-x-4 top-4 flex items-center gap-3 rounded-xl bg-surface/95 px-4 py-3 text-xs shadow-card backdrop-blur sm:inset-x-auto sm:start-4"
              aria-live="polite"
            >
              <MousePointerClick aria-hidden="true" className="size-4 shrink-0 text-teal-600" />
              <span className="text-body">
                انقر على منطقتك لعرض أقرب فني متاح —{" "}
                <strong className="font-semibold text-ink">{selected.name}</strong>:{" "}
                <span className="text-teal-700">{selected.eta}</span>
              </span>
            </div>
          </div>

          {/* District cards */}
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4" aria-label="المراكز المغطاة">
            {districts.map((d) => {
              const active = d.id === selectedId;
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(d.id)}
                    className={cn(
                      "flex h-full w-full items-start gap-3 rounded-2xl border bg-surface p-4 text-start transition-[border-color,box-shadow]",
                      active
                        ? "border-teal-600 shadow-raised ring-1 ring-teal-600"
                        : "border-line shadow-card hover:border-line-strong",
                    )}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint-300/70 text-teal-700">
                      <Icon name={d.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="font-bold text-ink">{d.name}</span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                            coverageStyles[d.coverage],
                          )}
                        >
                          {coverageLabels[d.coverage]}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted">{d.areas}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

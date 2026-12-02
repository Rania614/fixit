"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepperStep {
  id: number;
  title: string;
  subtitle?: string;
}

interface StepperProps {
  steps: StepperStep[];
  current: number;
  /** Furthest step the user has reached — steps up to it are clickable. */
  maxReached: number;
  onStepClick?: (id: number) => void;
  className?: string;
}

/**
 * Horizontal progress stepper (desktop) that collapses into a compact
 * "الخطوة X من N" bar on small screens. Completed/reached steps are buttons.
 */
export function Stepper({ steps, current, maxReached, onStepClick, className }: StepperProps) {
  const active = steps.find((s) => s.id === current);

  return (
    <nav aria-label="مراحل الطلب" className={className}>
      {/* Mobile */}
      <div className="md:hidden">
        <div className="flex items-center justify-between text-sm">
          <p className="font-bold text-ink">{active?.title}</p>
          <p className="text-xs text-muted tabular-nums">
            الخطوة {current} من {steps.length}
          </p>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-subtle"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={current}
          aria-label="تقدم الطلب"
        >
          <div
            className="h-full rounded-full bg-navy-800 transition-[width] duration-300"
            style={{ width: `${(current / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop */}
      <ol className="hidden gap-4 md:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((step) => {
          const isCurrent = step.id === current;
          const isDone = step.id < current || (step.id <= maxReached && step.id !== current);
          const reachable = step.id <= maxReached && onStepClick;
          const content = (
            <>
              <span className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold tabular-nums transition-colors",
                    isCurrent ? "bg-navy-800 text-white" : isDone ? "bg-teal-600 text-white" : "bg-subtle text-muted",
                  )}
                >
                  {isDone && !isCurrent ? <Check aria-hidden="true" className="size-4" /> : step.id}
                </span>
                <span className="min-w-0 text-start">
                  <span className={cn("block truncate text-sm font-bold", isCurrent ? "text-ink" : "text-body")}>
                    {step.title}
                  </span>
                  {step.subtitle && <span className="block truncate text-xs text-muted">{step.subtitle}</span>}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-3 block h-1.5 rounded-full transition-colors",
                  isCurrent ? "bg-navy-800" : isDone ? "bg-teal-600" : "bg-subtle",
                )}
              />
            </>
          );
          return (
            <li key={step.id}>
              {reachable && !isCurrent ? (
                <button
                  type="button"
                  onClick={() => onStepClick(step.id)}
                  className="block w-full rounded-lg text-start opacity-90 transition-opacity hover:opacity-100"
                  aria-label={`الانتقال إلى الخطوة ${step.id}: ${step.title}`}
                >
                  {content}
                </button>
              ) : (
                <div aria-current={isCurrent ? "step" : undefined} className="block">
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

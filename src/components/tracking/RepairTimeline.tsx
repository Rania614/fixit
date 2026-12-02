import { Check, Lock, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TimelineStatus, TimelineStep } from "@/types";

const statusLabel: Record<TimelineStatus, string> = {
  done: "مكتمل",
  active: "مرحلة نشطة",
  pending: "في الانتظار",
};

/** "المسار الزمني لمراحل الإصلاح" — 6 steps with done / active / pending styles. */
export function RepairTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <section
      aria-labelledby="timeline-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="timeline-title" className="text-xl font-bold sm:text-2xl">
            المسار الزمني لمراحل الإصلاح ({steps.length} خطوات)
          </h2>
          <p className="mt-1 text-xs text-muted">تتبع دورة حياة طلبك في الوقت الحقيقي بكل شفافية</p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-mint-100 px-3 py-1.5 text-xs font-semibold text-teal-700">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          متابعة إلكترونية موثقة
        </span>
      </div>

      <ol className="space-y-4">
        {steps.map((step, i) => {
          const active = step.status === "active";
          const done = step.status === "done";
          return (
            <li
              key={step.title}
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5",
                active ? "bg-navy-700 text-white shadow-raised" : "bg-canvas-alt",
              )}
            >
              <div className="flex flex-1 items-start gap-4 sm:items-center">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-full",
                    done && "bg-teal-600 text-white",
                    active && "bg-mint-300 text-navy-900",
                    step.status === "pending" && "bg-surface text-muted",
                  )}
                >
                  {done ? (
                    <Check aria-hidden="true" className="size-5" />
                  ) : active ? (
                    <RefreshCw aria-hidden="true" className="size-5 animate-spin [animation-duration:3s] motion-reduce:animate-none" />
                  ) : (
                    <Lock aria-hidden="true" className="size-4" />
                  )}
                </span>
                <div className="min-w-0 sm:w-64 sm:shrink-0">
                  <h3 className={cn("text-base font-bold", active ? "text-white" : "text-ink")}>
                    {i + 1}. {step.title}
                  </h3>
                  <p className={cn("text-xs tabular-nums", active ? "text-white/75" : "text-muted")}>{step.time}</p>
                </div>
                <p
                  className={cn(
                    "hidden flex-1 text-xs leading-6 tabular-nums sm:block",
                    active ? "text-white/80" : "text-muted",
                  )}
                >
                  {step.description}
                </p>
              </div>
              <p className={cn("text-xs leading-6 tabular-nums sm:hidden", active ? "text-white/80" : "text-muted")}>
                {step.description}
              </p>
              <span
                className={cn(
                  "self-start rounded-full px-3 py-1 text-[11px] font-bold sm:self-center",
                  done && "bg-mint-300 text-teal-700",
                  active && "bg-mint-300 text-navy-900",
                  step.status === "pending" && "bg-surface text-muted",
                )}
              >
                {statusLabel[step.status]}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

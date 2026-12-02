import { ShieldAlert } from "lucide-react";
import type { SafetyTip } from "@/types";
import { Icon } from "@/components/ui/Icon";

/** Safety guidance panel (dark-red shield tile + 3 tip cards). */
export function SafetyTips({
  title,
  subtitle,
  tips,
}: {
  title: string;
  subtitle: string;
  tips: SafetyTip[];
}) {
  return (
    <section
      aria-labelledby="safety-title"
      className="rounded-[var(--radius-card)] border border-line bg-canvas-alt p-5 sm:p-7"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-danger-800 text-white">
          <ShieldAlert aria-hidden="true" className="size-6" />
        </span>
        <div>
          <h2 id="safety-title" className="text-lg font-bold sm:text-xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {tips.map((tip) => (
          <li key={tip.title} className="rounded-2xl border border-line bg-surface p-5">
            <span className="grid size-9 place-items-center rounded-lg bg-subtle text-navy-800">
              <Icon name={tip.icon} className="size-4" />
            </span>
            <h3 className="mt-4 text-sm font-bold">{tip.title}</h3>
            <p className="mt-2 text-xs leading-6 text-muted">{tip.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

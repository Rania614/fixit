import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CommonIssue, IssueSeverity } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

const severityStyles: Record<IssueSeverity, string> = {
  "very-common": "bg-subtle text-muted",
  functional: "bg-mint-300 text-teal-700",
  critical: "bg-danger-50 text-danger-600",
  panel: "bg-subtle text-muted",
};

/** "الأعطال الشائعة التي نقوم بحلها" — 2×2 issue cards with severity tag + solution line. */
export function IssuesGrid({ issues }: { issues: CommonIssue[] }) {
  return (
    <section aria-labelledby="issues-title">
      <SectionHeader
        id="issues-title"
        eyebrow="تشخيص دقيق للعطل"
        title="الأعطال الشائعة التي نقوم بحلها"
        aside="اختر العطل لعرض الإجراء المناسب"
        size="sm"
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {issues.map((issue) => (
          <li
            key={issue.title}
            className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-subtle text-navy-800">
              <Icon name={issue.icon} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base leading-snug font-bold">{issue.title}</h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                    severityStyles[issue.severity],
                  )}
                >
                  {issue.tag}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{issue.description}</p>
              <p className="mt-3 flex items-start gap-1.5 text-xs font-medium text-teal-700">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                الحل: {issue.solution}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

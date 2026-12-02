import { processSteps } from "@/data/home";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "كيف تعمل المنصة؟" — 3 numbered step cards. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-canvas-alt py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          id="how-title"
          align="center"
          eyebrow="ببساطة وراحة بال"
          title="كيف تعمل المنصة؟"
          description="ثلاث خطوات بسيطة ومباشرة تعيد جهازك للعمل بكفاءة ومن دون أي تعقيد."
        />

        <ol className="grid gap-5 md:grid-cols-3">
          {processSteps.map((step) => (
            <li key={step.number}>
              <Card padding="lg" className="flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-xl text-base font-bold text-white tabular-nums",
                      step.tone === "teal" ? "bg-teal-600" : "bg-navy-800",
                    )}
                  >
                    {step.number}
                  </span>
                  <Icon name={step.icon} className="size-6 text-teal-600" />
                </div>
                <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
                <p className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-teal-700">
                  <Icon name={step.footnoteIcon} className="size-4" />
                  {step.footnote}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

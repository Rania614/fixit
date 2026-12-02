import { valueProps } from "@/data/home";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "ليه تختار FixIt Aswan؟" — 4 value cards. */
export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          id="why-title"
          eyebrow="مزايانا التنافسية"
          title={
            <>
              ليه تختار <span dir="ltr">FixIt Aswan</span>؟
            </>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {valueProps.map((v) => (
            <li key={v.title}>
              <Card className="h-full">
                <IconTile name={v.icon} tone={v.tone} />
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{v.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Calculator, Info } from "lucide-react";
import { pricingDisclaimer, pricingRows } from "@/data/pricing";
import { ctaLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * Transparent pricing table.
 * Desktop: a real <table>. Mobile: stacked cards (same data) — no horizontal scroll.
 */
export function PricingTable() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          id="pricing-title"
          eyebrow="شفافية مطلقة"
          title="اعرف تكلفة تصليح جهازك قبل ما تبدأ"
          description={
            <>
              نحرص في منصة <span dir="ltr">FixIt Aswan</span> على وضوح التكاليف لحماية المستهلك
              وتقديم تسعيرة عادلة تمامًا.
            </>
          }
        />

        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-card">
          {/* Desktop table */}
          <table className="hidden w-full text-sm md:table">
            <caption className="sr-only">جدول الأسعار الاسترشادية لأشهر أعطال الأجهزة</caption>
            <thead className="bg-subtle text-xs font-semibold text-muted">
              <tr>
                <th scope="col" className="px-6 py-4 text-start">نوع الجهاز / العطل الشائع</th>
                <th scope="col" className="px-4 py-4 text-start">التكلفة الاسترشادية التقريبية</th>
                <th scope="col" className="px-4 py-4 text-start">مدة الإصلاح المتوقعة</th>
                <th scope="col" className="px-4 py-4 text-start">فترة الضمان</th>
                <th scope="col" className="px-6 py-4 text-end">إجراء الفحص</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pricingRows.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-mint-50/60">
                  <th scope="row" className="px-6 py-5 text-start font-semibold text-ink">
                    <span className="flex items-center gap-3">
                      <Icon name={row.icon} className="size-5 shrink-0 text-teal-600" />
                      {row.device}
                    </span>
                  </th>
                  <td className="px-4 py-5 text-body tabular-nums">{row.estimate}</td>
                  <td className="px-4 py-5 text-muted">{row.duration}</td>
                  <td className="px-4 py-5 font-medium text-teal-600 tabular-nums">{row.warranty}</td>
                  <td className="px-6 py-5 text-end">
                    <ButtonLink href={`${ctaLinks.request}?service=${row.serviceSlug}`} variant="subtle" size="sm">
                      طلب فحص
                    </ButtonLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile cards */}
          <ul className="divide-y divide-line md:hidden">
            {pricingRows.map((row) => (
              <li key={row.id} className="p-5">
                <p className="flex items-center gap-2.5 font-bold text-ink">
                  <Icon name={row.icon} className="size-5 shrink-0 text-teal-600" />
                  {row.device}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                  <div className="col-span-2">
                    <dt className="text-muted">التكلفة الاسترشادية</dt>
                    <dd className="mt-0.5 font-semibold text-ink tabular-nums">{row.estimate}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">مدة الإصلاح</dt>
                    <dd className="mt-0.5 text-body">{row.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">الضمان</dt>
                    <dd className="mt-0.5 font-medium text-teal-600">{row.warranty}</dd>
                  </div>
                </dl>
                <ButtonLink
                  href={`${ctaLinks.request}?service=${row.serviceSlug}`}
                  variant="subtle"
                  size="sm"
                  fullWidth
                  className="mt-4"
                >
                  طلب فحص
                </ButtonLink>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div className="flex flex-col gap-4 border-t border-line bg-subtle/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="flex items-start gap-2 text-xs leading-6 text-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {pricingDisclaimer}
            </p>
            <ButtonLink
              href={`${ctaLinks.request}?type=quote`}
              icon={<Calculator aria-hidden="true" className="size-4" />}
              className="shrink-0"
            >
              طلب تقدير سعر مجاني
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

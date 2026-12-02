import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { homeCategories } from "@/data/home";
import { formatEGP } from "@/lib/utils";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "إيه اللي محتاج يتصلح النهاردة؟" — 8 service category cards (whole card is a link). */
export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeader
          id="categories-title"
          eyebrow="دليل الخدمات التخصصية"
          title="إيه اللي محتاج يتصلح النهاردة؟"
          aside="اختر نوع جهازك لاستعراض أسعار الفحص الاسترشادية وقائمة بأمهر الفنيين المتوفرين في محيطك بأسوان."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {homeCategories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/services/${c.serviceSlug}`}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised"
              >
                <IconTile name={c.icon} tone={c.tone} />
                <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{c.description}</p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                  <span className="font-semibold text-teal-600">
                    {c.priceLabel} <span className="tabular-nums">{formatEGP(c.priceFrom)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-navy-800 group-hover:text-teal-600">
                    عرض التفاصيل
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

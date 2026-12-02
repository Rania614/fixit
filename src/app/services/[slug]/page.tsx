import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/data/services";
import { getServiceDetail, serviceDetailSlugs } from "@/data/serviceDetails";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DetailHero } from "@/components/service-detail/DetailHero";
import { IssuesGrid } from "@/components/service-detail/IssuesGrid";
import { RepairOptions } from "@/components/service-detail/RepairOptions";
import { SafetyTips } from "@/components/service-detail/SafetyTips";
import { PricingFactors } from "@/components/service-detail/PricingFactors";
import { QuoteCard } from "@/components/service-detail/QuoteCard";
import { TestimonialCard } from "@/components/service-detail/TestimonialCard";
import { StandardsBanner } from "@/components/service-detail/StandardsBanner";

/** Pre-render every service detail page at build time. Unknown slugs hit notFound() below. */
export function generateStaticParams() {
  return serviceDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const detail = getServiceDetail(slug);
  if (!detail) return {};
  return { title: detail.heroTitle, description: detail.heroDescription };
}

/** /services/[slug] — service detail with sticky quote card. */
export default async function ServiceDetailPage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();

  return (
    <div className="container-page py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/" },
          { label: "الخدمات", href: "/services" },
          { label: service.shortTitle, href: `/services?category=${service.category}` },
          { label: detail.breadcrumbLabel, href: `/services/${service.slug}` },
        ]}
      />

      {/*
        Layout: main column (start/right in RTL) + sticky quote sidebar (end/left).
        Grid areas give the mobile order hero → quote card → details, while on
        desktop the sidebar spans both rows and sticks while scrolling.
      */}
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-14">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <DetailHero detail={detail} service={service} />
        </div>

        <aside
          aria-label="احجز الخدمة"
          className="space-y-5 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
        >
          <QuoteCard service={service} detail={detail} />
          <TestimonialCard testimonial={detail.testimonial} />
        </aside>

        <div className="min-w-0 space-y-14 lg:col-start-1 lg:row-start-2">
          <IssuesGrid issues={detail.issues} />
          <RepairOptions options={detail.options} />
          <SafetyTips title={detail.safetyTitle} subtitle={detail.safetySubtitle} tips={detail.safetyTips} />
          <PricingFactors factors={detail.pricingFactors} />

          <section aria-labelledby="faq-title">
            <SectionHeader
              id="faq-title"
              eyebrow="إجابات مباشرة"
              title={detail.faqTitle}
              size="sm"
            />
            <Accordion items={detail.faqs} defaultOpen={0} />
          </section>

          <StandardsBanner />
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Info, ShieldCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import { AiDiagnosisCard, CoverageWidget, SupportCard } from "@/components/services/ServicesSidebar";
import { QualityJourney } from "@/components/services/QualityJourney";
import { serviceCategories } from "@/data/services";
import type { ServiceCategoryId } from "@/types";

export const metadata: Metadata = {
  title: "استكشف خدمات الإصلاح والصيانة",
  description:
    "تصفح كافة تصنيفات الصيانة للأجهزة المنزلية والإلكترونية في أسوان مع أسعار استرشادية شفافة وفنيين متخصصين.",
};

/** /services — catalog with filters, category pills, cards grid and helper sidebar. */
export default function ServicesPage(props: PageProps<"/services">) {
  return (
    <div className="container-page py-10 sm:py-14">
      {/* ---------- Page header ---------- */}
      <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Badge size="md" icon={<BadgeCheck aria-hidden="true" className="size-4" />}>
            شبكة ورش وفنيين معتمدين بكامل محافظة أسوان
          </Badge>
          <h1 className="mt-5 text-3xl leading-tight font-bold sm:text-[2.5rem]">
            استكشف خدمات الإصلاح والصيانة
          </h1>
          <p className="mt-4 text-base leading-8 text-muted">
            تصفح كافة تصنيفات الصيانة للأجهزة المنزلية والإلكترونية مع أسعار استرشادية شفافة وفنيين
            متخصصين في أسوان.
          </p>
        </div>

        <dl className="grid shrink-0 grid-cols-2 gap-3 rounded-2xl border border-line bg-surface p-2 shadow-card">
          <HeaderStat icon={<ShieldCheck className="size-5" aria-hidden="true" />} value="30 يوم" label="ضمان على القطع" />
          <HeaderStat icon={<Users className="size-5" aria-hidden="true" />} value="+120" label="فني وورشة معتمدة" />
        </dl>
      </header>

      {/* ---------- Pricing notice ---------- */}
      <div className="my-8 flex flex-col gap-3 rounded-2xl border border-line bg-canvas-alt px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="flex items-start gap-3 leading-7 text-body">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-navy-800 shadow-card">
            <Info aria-hidden="true" className="size-4" />
          </span>
          <span>
            <strong className="font-bold text-ink">تنويه هام: </strong>
            جميع الأسعار المعروضة هي أسعار استرشادية أولية بالجنيه المصري لضمان الشفافية، والسعر
            النهائي يحدده الفني بعد الفحص الميداني وموافقتك.
          </span>
        </p>
        <Link
          href="/#pricing"
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-navy-800 underline underline-offset-4 hover:text-teal-600"
        >
          دليل تسعير القطع
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {/* ---------- Catalog ----------
          The header above is prerendered (static shell); the catalog reads
          `searchParams` (e.g. /services?category=phones) so it streams in
          inside a Suspense boundary with a skeleton placeholder. */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

function HeaderStat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-canvas-alt px-4 py-3">
      <span className="text-teal-600">{icon}</span>
      <div className="flex flex-col-reverse">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="text-lg font-bold text-ink tabular-nums">{value}</dd>
      </div>
    </div>
  );
}

async function Catalog({ searchParams }: { searchParams: PageProps<"/services">["searchParams"] }) {
  const { category } = await searchParams;
  const initialCategory = serviceCategories.find((c) => c.id === category)?.id as
    | ServiceCategoryId
    | undefined;

  return (
    <ServicesExplorer
      initialCategory={initialCategory}
      sidebar={
        <>
          <AiDiagnosisCard />
          <CoverageWidget />
          <SupportCard />
        </>
      }
      footer={<QualityJourney />}
    />
  );
}

/** Lightweight placeholder that mirrors the catalog layout (prevents layout shift). */
function CatalogSkeleton() {
  return (
    <div aria-busy="true" aria-label="جاري تحميل الخدمات" className="animate-pulse">
      <div className="h-40 rounded-[var(--radius-card)] bg-surface shadow-card" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-[460px] rounded-[var(--radius-card)] bg-surface shadow-card" />
          ))}
        </div>
        <div className="hidden h-[520px] rounded-[var(--radius-card)] bg-navy-800/90 lg:block" />
      </div>
    </div>
  );
}

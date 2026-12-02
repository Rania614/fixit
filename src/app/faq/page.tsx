import type { Metadata } from "next";
import { Suspense } from "react";
import { faqCategories, faqs } from "@/data/faqs";
import type { FaqCategoryId } from "@/types";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { CertifiedTechniciansCard, GuideDownloadCard, TrustMetricsCard } from "@/components/faq/FaqSidebar";
import { SupportCtaBanner } from "@/components/faq/SupportCtaBanner";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة — مركز المساعدة",
  description:
    "إجابات رسمية حول طلب فني الصيانة في أسوان، رسوم الكشف والتسعير بالجنيه، الضمان المعتمد، تتبع الطلب، وانضمام الفنيين والورش.",
};

/** FAQPage structured data for search engines (static content, safe to inline). */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [f.answer, ...(f.steps?.map((s) => `${s.title} ${s.text}`) ?? [])].join(" "),
    },
  })),
};

/** /faq — supports ?category=pricing and ?q=… deep links. */
export default function FaqPage(props: PageProps<"/faq">) {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, trusted JSON from our own data ("<" escaped to keep the script tag safe).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Suspense fallback={<FaqExplorer sidebar={<Sidebar />} />}>
        <FaqWithParams searchParams={props.searchParams} />
      </Suspense>
      <div className="container-page pb-16">
        <SupportCtaBanner />
      </div>
    </>
  );
}

async function FaqWithParams({ searchParams }: { searchParams: PageProps<"/faq">["searchParams"] }) {
  const sp = await searchParams;
  const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const category = faqCategories.find((c) => c.id === pick(sp.category))?.id as FaqCategoryId | undefined;
  const q = pick(sp.q)?.slice(0, 80);
  return <FaqExplorer sidebar={<Sidebar />} initialCategory={category} initialQuery={q} />;
}

function Sidebar() {
  return (
    <>
      <TrustMetricsCard />
      <CertifiedTechniciansCard />
      <GuideDownloadCard />
    </>
  );
}

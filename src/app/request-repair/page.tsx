import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCheck, Headset, ShieldCheck, Timer, Zap } from "lucide-react";
import { districts } from "@/data/districts";
import { getServiceDetail } from "@/data/serviceDetails";
import { site } from "@/data/site";
import { RequestWizard } from "@/components/request/RequestWizard";

export const metadata: Metadata = {
  title: "حجز زيارة صيانة منزلية فورية",
  description: "اطلب فني صيانة معتمد في أسوان خلال دقيقتين: بيانات بسيطة، تشخيص ذكي للعطل، وتقدير سعر استرشادي فوري.",
};

/** /request-repair — 5-step repair request wizard. */
export default function RequestRepairPage(props: PageProps<"/request-repair">) {
  return (
    <>
      <TrustStrip />
      <div className="container-page py-8 sm:py-10">
        {/* The wizard reads ?service=&device=&district= deep links, so it streams in a Suspense boundary. */}
        <Suspense fallback={<WizardSkeleton />}>
          <PrefilledWizard searchParams={props.searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function PrefilledWizard({ searchParams }: { searchParams: PageProps<"/request-repair">["searchParams"] }) {
  const sp = await searchParams;
  const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const serviceSlug = pick(sp.service);
  const device = pick(sp.device);
  const district = pick(sp.district);

  // Only accept values that exist in our data (never trust query strings blindly).
  const detail = serviceSlug ? getServiceDetail(serviceSlug) : undefined;
  return (
    <RequestWizard
      initial={{
        serviceSlug: detail ? serviceSlug : undefined,
        deviceType: detail && device && detail.quote.deviceOptions.includes(device) ? device : undefined,
        district: districts.some((d) => d.id === district) ? district : undefined,
      }}
    />
  );
}

/** Thin reassurance bar under the navbar (as in the mockup). */
function TrustStrip() {
  return (
    <div className="border-b border-line bg-canvas-alt">
      <div className="container-page scrollbar-none flex items-center gap-3 overflow-x-auto py-3 text-xs whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-300 px-3 py-1.5 font-semibold text-teal-700">
          <Zap aria-hidden="true" className="size-3.5" />
          خدمة فورية ومضمونة بأسوان
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1.5 text-body">
          <Timer aria-hidden="true" className="size-3.5" />
          يستغرق أقل من دقيقتين
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-sky-600">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          طلب كزائر متاح دون تسجيل إلزامي
        </span>
        <span className="ms-auto inline-flex items-center gap-1.5 font-semibold text-ink">
          <Headset aria-hidden="true" className="size-4 text-teal-600" />
          طوارئ الصيانة:
          <a href={`tel:${site.hotlineTel}`} dir="ltr" className="hover:text-teal-600">
            {site.hotline}
          </a>
        </span>
        <span className="inline-flex items-center gap-1.5 text-teal-700">
          <BadgeCheck aria-hidden="true" className="size-4" />
          فنيون معتمدون ومفحوصون جنائياً
        </span>
      </div>
    </div>
  );
}

function WizardSkeleton() {
  return (
    <div aria-busy="true" aria-label="جاري تحميل نموذج الطلب" className="animate-pulse">
      <div className="h-44 rounded-[var(--radius-card)] bg-surface shadow-card" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="h-[520px] rounded-[var(--radius-card)] bg-surface shadow-card" />
        <div className="h-[620px] rounded-[var(--radius-card)] bg-surface shadow-card" />
      </div>
    </div>
  );
}

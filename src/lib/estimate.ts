import { estimateRules, INSPECTION_FEE, transportFees } from "@/data/requestWizard";
import { getService } from "@/data/services";
import type { Estimate, RepairRequestData } from "@/types";
import { formatEGP } from "./utils";

/**
 * Pure function: request data → live pre-inspection estimate shown in the
 * wizard sidebar. Kept framework-free so it can be unit tested or reused by
 * an API route later.
 */
export function buildEstimate(data: RepairRequestData): Estimate {
  const service = data.serviceSlug ? getService(data.serviceSlug) : undefined;
  const rule = service ? estimateRules[service.slug] : undefined;
  const transport = data.visitType === "workshop" ? 0 : (transportFees[data.district] ?? 0);

  const deviceLabel = service
    ? [service.shortTitle, data.deviceType].filter(Boolean).join(" — ")
    : "لم يتم تحديد الجهاز بعد";

  const laborFrom = rule?.laborFrom ?? 0;
  const min = laborFrom + transport;
  const max = (rule?.rangeTo ?? 0) + transport;

  return {
    deviceLabel,
    warrantyDays: rule?.warrantyDays ?? 90,
    min,
    max,
    lines: [
      {
        label: data.visitType === "workshop" ? "رسوم الفحص في الورشة:" : "رسوم كشف ومعاينة منزلية (أسوان):",
        original: formatEGP(INSPECTION_FEE),
        value: "مجاناً عند الإصلاح",
        emphasis: "teal",
      },
      {
        label: "الحد الأدنى المتوقع للمصنعية:",
        value: rule ? formatEGP(laborFrom) : "—",
        emphasis: "ink",
      },
      { label: "متوسط تكلفة قطع الغيار المعتمدة:", value: "حسب الفحص الدقيق", emphasis: "ink" },
      {
        label: data.visitType === "workshop" ? "رسوم الانتقال (تسليم بالورشة):" : "رسوم الانتقال داخل أحياء أسوان:",
        value: transport === 0 ? "0 ج.م (تغطية شاملة)" : formatEGP(transport),
        emphasis: transport === 0 ? "teal" : "ink",
      },
    ],
  };
}

/** Mock order number generator (Phase 3 will receive it from the API). */
export function generateOrderId(): string {
  return `ASW-${Math.floor(1000 + Math.random() * 9000)}`;
}

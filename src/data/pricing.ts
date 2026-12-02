import type { PricingRow } from "@/types";

/** Home "اعرف تكلفة تصليح جهازك قبل ما تبدأ" table. */
export const pricingRows: PricingRow[] = [
  {
    id: "phones",
    serviceSlug: "smartphones",
    device: "الهواتف الذكية (شاشة / بطارية)",
    icon: "smartphone",
    estimate: "تبدأ من 600 ج.م",
    duration: "خلال ساعتين إلى 24 ساعة",
    warranty: "90 يوماً معتمدة",
  },
  {
    id: "laptops",
    serviceSlug: "laptops",
    device: "اللابتوب والكمبيوتر المكتبي",
    icon: "laptop",
    estimate: "تبدأ من 700 ج.م",
    duration: "من يوم إلى 3 أيام عمل",
    warranty: "60 يوماً",
  },
  {
    id: "fridge-compressor",
    serviceSlug: "refrigerators",
    device: "موتور الثلاجة (الضاغط الأصلي)",
    icon: "fridge",
    estimate: "حوالي 5,000 ج.م (شامل التركيب والفريون)",
    duration: "زيارة منزلية (خلال 4 ساعات)",
    warranty: "6 أشهر على الموتور",
  },
  {
    id: "washers",
    serviceSlug: "washing-machines",
    device: "الغسالات الأوتوماتيك وفوق أوتوماتيك",
    icon: "washer",
    estimate: "حسب نوع العطل وقطع الغيار (كشف 300 ج.م)",
    duration: "زيارة منزلية فورية",
    warranty: "90 يوماً على القطع",
  },
];

export const pricingDisclaimer =
  "الأسعار المعروضة استرشادية ويتم تأكيد السعر النهائي الدقيق بالكامل بعد فحص الفني للجهاز وموافقتك المسبقة.";

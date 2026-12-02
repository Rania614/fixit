import type { TrackingState } from "@/types";

/**
 * Order lifecycle states — used by the tracking page in Phase 2.
 * Defined now so services/forms share one source of truth for status labels.
 */
export const trackingStates: TrackingState[] = [
  {
    status: "received",
    label: "تم استلام الطلب",
    description: "تم تسجيل طلبك وجاري مطابقته مع أقرب فني معتمد.",
    icon: "clipboard",
  },
  {
    status: "technician-assigned",
    label: "تم تعيين الفني",
    description: "الفني في الطريق إليك أو بانتظار وصول جهازك للورشة.",
    icon: "truck",
  },
  {
    status: "inspection",
    label: "الفحص والتشخيص",
    description: "يتم فحص الجهاز وإرسال السعر النهائي لموافقتك.",
    icon: "scan",
  },
  {
    status: "repairing",
    label: "جاري الإصلاح",
    description: "بدأ الفني في الإصلاح بعد موافقتك على السعر.",
    icon: "wrench",
  },
  {
    status: "quality-check",
    label: "اختبار الجودة",
    description: "تجربة شاملة للجهاز للتأكد من سلامة الإصلاح.",
    icon: "badge-check",
  },
  {
    status: "delivered",
    label: "تم التسليم",
    description: "تم تسليم الجهاز وإصدار وثيقة الضمان الرقمية.",
    icon: "package",
  },
];

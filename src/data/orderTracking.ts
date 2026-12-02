import type { DemoOrderState, TimelineStatus, TimelineStep, TrackedOrder } from "@/types";
import { technicians } from "./technicians";

/* ==========================================================================
   Order tracking mock data.
   One demo order (ASW-4829) shown at three lifecycle states so the UI can be
   reviewed via the "معاينة حالات الطلب التجريبية" switcher.
   ========================================================================== */

export const DEMO_ORDER_ID = "ASW-4829";
export const DEMO_PHONE = "01148291034";

export const demoStateLabels: Record<DemoOrderState, string> = {
  new: "طلب مسجل جديد",
  repairing: "جاري الإصلاح (الحالي)",
  completed: "مكتمل ومسلّم بالضمان",
};

/** The 6 lifecycle steps; status is derived from the active stage. */
const timelineTemplate: Omit<TimelineStep, "status">[] = [
  {
    title: "تم استلام الطلب وتوثيقه",
    time: "الخميس، 10:15 صباحاً",
    description: "تم قيد الطلب بنجاح بنظام الفحص المركزي لمدينة أسوان وتوليد رمز المتابعة ASW-4829.",
  },
  {
    title: "قيد المراجعة والتوزيع الجغرافي",
    time: "الخميس، 10:45 صباحاً",
    description: "تحليل العطل وتعيين نطاق الخدمة لأقرب الفنيين المؤهلين المعتمدين لمنطقة حي العقاد.",
  },
  {
    title: "استلام عروض أسعار الفنيين",
    time: "الخميس، 11:30 صباحاً",
    description: "تم استلام 3 عروض معتمدة ومقارنة الأسعار لاختيار العرض ذي التقييم الأعلى 4.9/5.",
  },
  {
    title: "تأكيد الحجز وموعد الزيارة",
    time: "الخميس، 12:10 ظهراً",
    description: "تأكيد موعد معاينة موقع العميل والاتفاق على التكلفة المبدئية 450 جنيه شاملة الكشف.",
  },
  {
    title: "جاري الإصلاح واختبار قطع الغيار",
    time: "الآن قيد التنفيذ المباشر",
    description: "يقوم الفني حالياً بتفريغ دائرة التبريد ولحام ماسورة النحاس وإعادة شحن غاز R410A الأصلي.",
  },
  {
    title: "اكتمال الإصلاح وتسليم الضمان",
    time: "الخطوة القادمة",
    description: "تسليم وثيقة الضمان الإلكترونية الصادرة من FixIt لـ 6 أشهر وسداد الفاتورة إلكترونياً أو نقداً.",
  },
];

function buildTimeline(activeIndex: number, allDone = false): TimelineStep[] {
  return timelineTemplate.map((step, i) => {
    const status: TimelineStatus = allDone || i < activeIndex ? "done" : i === activeIndex ? "active" : "pending";
    // Completed orders show a real time for the last steps instead of "الآن"/"القادمة".
    const time =
      allDone && i >= 4 ? (i === 4 ? "الخميس، 4:55 مساءً" : "الخميس، 5:40 مساءً") : status === "pending" ? "في الانتظار" : step.time;
    return { ...step, time, status };
  });
}

const ibrahim = technicians[0];

const base: Omit<TrackedOrder, "state" | "stageNumber" | "stageLabel" | "lastUpdate" | "timeline" | "eta" | "schedule"> = {
  id: DEMO_ORDER_ID,
  phone: DEMO_PHONE,
  device: { name: "تكييف كاريير سبليت 2.25 حصان", issue: "عطل تبريد مفاجئ + تسريب شحنة فريون", icon: "fan" },
  location: { area: "حي العقاد، أسوان", address: "عمارة الأطباء، شقة 402، بجوار الاستاد", districtId: "aswan-city" },
  technician: ibrahim,
  vehicle: { plate: "ص و د 7824", model: "فان صيانة مجهزة" },
  attachments: [
    { slot: "track-attachment-pressure", alt: "قياس ضغط الفريون في الوحدة الخارجية", caption: "ضغط الفريون" },
    { slot: "track-attachment-board", alt: "اختبار كارتة الوحدة الخارجية بجهاز القياس", caption: "اختبار الكارتة" },
    { slot: "track-attachment-parts", alt: "قطع غيار أصلية مغلفة قبل التركيب", caption: "قطع أصلية" },
  ],
  reportNumber: "842",
  costs: [
    { label: "كشف وفحص كهربائي معتمد", amount: 150 },
    { label: "شحن غاز فريون أصلي (شحنة كاملة)", amount: 300 },
    { label: "مصنعية معالجة لحام دائرة النحاس", amount: 180 },
  ],
};

export const demoOrders: Record<DemoOrderState, TrackedOrder> = {
  new: {
    ...base,
    state: "new",
    stageNumber: 1,
    stageLabel: "المرحلة 1: تم استلام الطلب",
    lastUpdate: "منذ 3 دقائق",
    eta: "بانتظار التعيين",
    schedule: { value: "بانتظار تأكيد الموعد", note: "سيتم التواصل معك خلال 30 دقيقة" },
    timeline: buildTimeline(1),
  },
  repairing: {
    ...base,
    state: "repairing",
    stageNumber: 5,
    stageLabel: "المرحلة 5: جاري الإصلاح والتركيب",
    lastUpdate: "منذ 18 دقيقة",
    eta: "4:45 م",
    schedule: { value: "اليوم، 4:30 – 6:00 م", note: "الفني تحرك نحو الموقع الآن" },
    timeline: buildTimeline(4),
  },
  completed: {
    ...base,
    state: "completed",
    stageNumber: 6,
    stageLabel: "المرحلة 6: مكتمل ومسلّم بالضمان",
    lastUpdate: "منذ ساعتين",
    eta: "تمت الزيارة",
    schedule: { value: "الخميس، 4:30 – 6:00 م", note: "تم التسليم واختبار التبريد بنجاح" },
    timeline: buildTimeline(5, true),
  },
};

/**
 * Mock lookup. Phone must match the stored one; leading spaces/dashes are ignored.
 * Real implementation (Phase 3) will call the orders API.
 */
export function findOrder(orderId: string, phone: string): TrackedOrder | null {
  const id = orderId.trim().toUpperCase();
  const tel = phone.replace(/[\s-]/g, "");
  if (id === DEMO_ORDER_ID && tel === DEMO_PHONE) return demoOrders.repairing;
  return null;
}

/** Guarantees shown under the tracking page. */
export const trackingGuarantees = [
  {
    title: "وثيقة ضمان 180 يوماً",
    description: "أي عطل متكرر في نفس القطعة المستبدلة خلال 6 أشهر يتم إصلاحه مجاناً تماماً بدون أي رسوم كشف أو انتقال إضافية.",
    icon: "shield" as const,
    tone: "mint" as const,
  },
  {
    title: "أمان الخصوصية داخل المنزل",
    description: "جميع الفنيين مسجلون ببطاقات الهوية الوطنية وكارت مزاولة المهنة ولا يتم الزيارة إلا بكود سري لتأكيد الهوية.",
    icon: "id-card" as const,
    tone: "navy" as const,
  },
  {
    title: "التسعير العادل والمحدد",
    description: "تخضع أسعار الخدمات للائحة الاسترشادية لغرفة تجارة أسوان لمنع المغالاة واستغلال فترات ذروة الصيف الحار.",
    icon: "coins" as const,
    tone: "mint" as const,
  },
];

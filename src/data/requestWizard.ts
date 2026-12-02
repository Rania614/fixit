import type { EstimateRule, RepairRequestData, TimeSlot, WizardStep } from "@/types";

/** The 5 wizard steps (titles match the mockup). */
export const wizardSteps: WizardStep[] = [
  { id: 1, title: "بيانات العميل", subtitle: "الهاتف والتواصل" },
  { id: 2, title: "نوع الجهاز والقسم", subtitle: "تحديد الصنف" },
  { id: 3, title: "تشخيص العطل", subtitle: "المساعد الذكي والصور" },
  { id: 4, title: "الموقع والموعد", subtitle: "أحياء أسوان والوقت" },
  { id: 5, title: "المراجعة والاعتماد", subtitle: "تأكيد حجز الفحص" },
];

export const emptyRequest: RepairRequestData = {
  isGuest: true,
  fullName: "",
  phone: "",
  altPhone: "",
  contactMethod: "whatsapp",
  serviceSlug: "",
  deviceType: "",
  brandModel: "",
  symptoms: [],
  description: "",
  urgency: "normal",
  attachments: [],
  district: "aswan-city",
  address: "",
  visitType: "home",
  date: "",
  timeSlot: "",
  acceptTerms: false,
};

/** Visit windows offered in step 4. */
export const timeSlots: TimeSlot[] = [
  { id: "morning", label: "صباحاً", range: "9:00 – 12:00", icon: "sunrise" },
  { id: "noon", label: "ظهراً", range: "12:00 – 3:00", icon: "sun-bright" },
  { id: "afternoon", label: "عصراً", range: "3:00 – 6:00", icon: "clock-3" },
  { id: "evening", label: "مساءً", range: "6:00 – 9:00", icon: "moon" },
];

/** Visit fee waived when the repair goes ahead (mockup: ~~150~~ مجاناً عند الإصلاح). */
export const INSPECTION_FEE = 150;

/** Travel fee by district (Aswan city is covered at no cost). Workshop drop-off is always free. */
export const transportFees: Record<string, number> = {
  "aswan-city": 0,
  sahary: 30,
  "kom-ombo": 50,
  daraw: 50,
  "nasr-nuba": 70,
  edfu: 80,
};

/** Pricing rules per service slug used by the live estimate sidebar. */
export const estimateRules: Record<string, EstimateRule> = {
  smartphones: { laborFrom: 150, rangeTo: 1100, warrantyDays: 30 },
  laptops: { laborFrom: 250, rangeTo: 1200, warrantyDays: 60 },
  refrigerators: { laborFrom: 200, rangeTo: 1200, warrantyDays: 90 },
  "washing-machines": { laborFrom: 180, rangeTo: 900, warrantyDays: 90 },
  "air-conditioners": { laborFrom: 180, rangeTo: 450, warrantyDays: 90 },
  "smart-tv": { laborFrom: 200, rangeTo: 1500, warrantyDays: 90 },
  "electrical-plumbing": { laborFrom: 120, rangeTo: 600, warrantyDays: 60 },
  "small-appliances": { laborFrom: 100, rangeTo: 650, warrantyDays: 60 },
};

/** Generic symptoms offered when a service has no specific list. */
export const genericSymptoms = ["الجهاز لا يعمل نهائياً", "صوت غير طبيعي", "رائحة احتراق", "يفصل بعد التشغيل"];

/** Maximum photos/videos the customer may attach in step 3. */
export const MAX_ATTACHMENTS = 4;

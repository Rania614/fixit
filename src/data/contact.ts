import type { ContactChannel, Faq, VisualFeature, WorkingHours } from "@/types";
import { site } from "./site";

/** "مقرنا وخطوط الدعم" channels card. */
export const contactChannels: ContactChannel[] = [
  {
    label: "الخط الساخن لخدمة العملاء",
    icon: "phone",
    tone: "sky",
    lines: [
      { text: site.hotline, href: `tel:${site.hotlineTel}`, ltr: true, emphasis: true },
      { text: site.supportPhone, href: `tel:${site.supportPhone.replace(/-/g, "")}`, ltr: true },
    ],
  },
  {
    label: "دعم واتساب الفوري (صور الأعطال)",
    icon: "message",
    tone: "mint",
    lines: [{ text: site.whatsapp, href: site.whatsappLink, ltr: true, emphasis: true }],
  },
  {
    label: "المركز الإداري والدعم اللوجستي",
    icon: "store",
    tone: "sky",
    lines: [{ text: "شارع كورنيش النيل، برج الأطباء، الدور الرابع، مدينة أسوان", emphasis: true }],
    note: "بالقرب من متحف النوبة ومجمع المحاكم",
  },
];

export const workingHours: WorkingHours[] = [
  { days: "السبت إلى الخميس", hours: "8:00 ص – 10:00 م" },
  { days: "الجمعة (طوارئ وتبريد)", hours: "1:00 ظ – 9:00 م" },
];

/** Subjects offered in the contact form's device/service dropdown. */
export const contactServiceOptions = [
  "الهواتف الذكية",
  "اللابتوب والكمبيوتر",
  "الثلاجات والديب فريزر",
  "الغسالات",
  "التكييفات",
  "الشاشات والتلفزيونات",
  "الكهرباء والسباكة",
  "الأجهزة الصغيرة",
  "استفسار عام / شكوى",
  "شراكة ورشة أو فني",
];

export const partnerPerks = [
  "بدون اشتراكات شهرية، عمولة رمزية عند إتمام التصليح",
  "توفير قطع غيار أصلية بخصومات تجارية حصرية",
];

export const visualFeatures: VisualFeature[] = [
  {
    title: "صيانة التكييفات المركزية والصحراوية",
    image: { slot: "contact-feature-ac", alt: "فني يصلح وحدة تكييف داخل منزل أسواني" },
  },
  {
    title: "إصلاح دقيق للوحات الإلكترونية والشاشات",
    image: { slot: "contact-feature-boards", alt: "فني يلحم لوحة إلكترونية في ورشة معتمدة" },
  },
  {
    title: "وحدات فحص ميدانية سريعة بكافة المراكز",
    image: { slot: "contact-feature-van", alt: "فان صيانة FixIt على كورنيش النيل في أسوان" },
  },
];

export const contactFaqs: Faq[] = [
  {
    question: "كم تبلغ تكلفة الكشف والمعاينة المنزلية؟",
    answer:
      "رسوم المعاينة في مدينة أسوان تبدأ من 70 جنيهاً مصرياً، وتُخصم بالكامل من تكلفة الإصلاح الإجمالية في حال وافقت على عرض السعر وقام الفني بإجراء الصيانة فوراً.",
  },
  {
    question: "ما هي مدة الضمان التي تقدمها المنصة على الإصلاح؟",
    answer:
      "نمنح وثيقة ضمان رقمية معتمدة تبدأ من 60 يوماً وتصل إلى 12 شهراً بحسب نوع الصيانة وقطعة الغيار المستبدلة، ويمكنك التحقق من سريان الضمان عبر كود QR مطبوع على الفاتورة.",
  },
  {
    question: "هل تخدمون مراكز خارج نطاق مدينة أسوان مثل كوم أمبو وإدفو؟",
    answer:
      "نعم، لدينا ورش معتمدة وفنيون مقيمون في مراكز كوم أمبو، إدفو، دراو، ونصر النوبة، ويتم توجيه أقرب فني متخصص لموقعك الجغرافي المسجل في الطلب.",
  },
  {
    question: "كيف أضمن أمان الفني الذي يدخل منزلي؟",
    answer:
      "جميع الفنيين المسجلين في FixIt Aswan يخضعون للفحص الجنائي ومراجعة الهوية ومطابقة الخبرة العملية الفنية، وتتلقى صورة واسم وبيانات اعتماد الفني عبر رسالة SMS قبل وصوله.",
  },
];

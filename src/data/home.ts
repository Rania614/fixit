import type { HomeCategory, ProcessStep, Stat, ValueProp } from "@/types";
import type { IconName } from "@/components/ui/Icon";

export const heroStats: Stat[] = [
  { value: "+180", label: "فني وورشة معتمدة" },
  { value: "100%", label: "ضمان على قطع الغيار" },
  { value: "30 دقيقة", label: "متوسط سرعة الرد" },
];

/** Vertical quick-category rail next to the hero visual. */
export const heroQuickRail: { label: string; icon: IconName; href: string }[] = [
  { label: "الهواتف الذكية", icon: "smartphone", href: "/services/smartphones" },
  { label: "اللابتوب والكمبيوتر", icon: "laptop", href: "/services/laptops" },
  { label: "الثلاجات", icon: "fridge", href: "/services/refrigerators" },
  { label: "الغسالات", icon: "washer", href: "/services/washing-machines" },
  { label: "التكييفات", icon: "snowflake", href: "/services/air-conditioners" },
  { label: "الشاشات", icon: "tv", href: "/services/smart-tv" },
  { label: "الأجهزة الصغيرة", icon: "microwave", href: "/services/small-appliances" },
];

export const homeCategories: HomeCategory[] = [
  {
    id: "phones",
    title: "الهواتف الذكية",
    description: "تغيير شاشات، بطاريات أصلية، حل مشاكل الشحن واللوحة الأم (Motherboard).",
    icon: "smartphone",
    tone: "mint",
    priceLabel: "تبدأ من",
    priceFrom: 600,
    serviceSlug: "smartphones",
  },
  {
    id: "computers",
    title: "اللابتوب والكمبيوتر",
    description: "ترقية الهاردوير، تنظيف دوائر التبريد، تصليح مفصلات الشاشات وأنظمة التشغيل.",
    icon: "laptop",
    tone: "sky",
    priceLabel: "تبدأ من",
    priceFrom: 700,
    serviceSlug: "laptops",
  },
  {
    id: "fridges",
    title: "الثلاجات والديب فريزر",
    description: "شحن الفريون، صيانة وتغيير الموتور (الضاغط)، ضبط الترموستات وعزل الأبواب.",
    icon: "fridge",
    tone: "mint",
    priceLabel: "كشف من",
    priceFrom: 350,
    serviceSlug: "refrigerators",
  },
  {
    id: "washers",
    title: "الغسالات والأطباق",
    description: "إصلاح كارتات الشغل، استبدال طلمبات الصرف، معالجة صوت الحلة والسخانات.",
    icon: "washer",
    tone: "sky",
    priceLabel: "كشف من",
    priceFrom: 300,
    serviceSlug: "washing-machines",
  },
  {
    id: "ac",
    title: "تكييفات الهواء",
    description: "تنظيف الوحدات الداخلية والخارجية، تعبئة غاز R410/R22 وصيانة كارتات التحكم.",
    icon: "snowflake",
    tone: "mint",
    priceLabel: "غسيل وصيانة",
    priceFrom: 450,
    serviceSlug: "air-conditioners",
  },
  {
    id: "tv",
    title: "الشاشات والتلفزيونات",
    description: "تغيير مساطر الليدات (LED Backlight)، صيانة دوائر الباور، T-Con، وإصلاح الصوت.",
    icon: "tv",
    tone: "sky",
    priceLabel: "تبدأ من",
    priceFrom: 550,
    serviceSlug: "smart-tv",
  },
  {
    id: "microwave",
    title: "الميكروويف والأفران",
    description: "استبدال الماجنترون، صيانة مفاتيح التحكم، ومعالجة الأعطال الحرارية والمسخنات.",
    icon: "microwave",
    tone: "mint",
    priceLabel: "تبدأ من",
    priceFrom: 400,
    serviceSlug: "small-appliances",
  },
  {
    id: "small",
    title: "أجهزة منزلية صغيرة",
    description: "مكانس كهربائية، خلاطات، سخانات مياه منزلية، ومكاوي البخار بمختلف موديلاتها.",
    icon: "plug",
    tone: "sky",
    priceLabel: "تبدأ من",
    priceFrom: 250,
    serviceSlug: "small-appliances",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "سجّل طلبك",
    description:
      "صف مشكلة جهازك بدقة، حدد موقعك في أسوان، وارفع صورة أو فيديو اختياري لتسهيل التشخيص المبدئي على الفني.",
    icon: "clipboard",
    footnote: "يستغرق أقل من دقيقتين",
    footnoteIcon: "zap",
    tone: "navy",
  },
  {
    number: "02",
    title: "اختار الفني المناسب",
    description:
      "قارن عروض الأسعار المقدمة ومواعيد الزيارة مع مراجعة تقييمات الجيران وتجارب العملاء الحقيقية لكل فني أو ورشة.",
    icon: "arrow-left-right",
    footnote: "تقييمات موثقة من أهالي أسوان",
    footnoteIcon: "star",
    tone: "navy",
  },
  {
    number: "03",
    title: "صلّح جهازك براحة بال",
    description:
      "استقبل الفني في منزلك أو توجه للورشة المعتمدة. الدفع يتم بعد تمام الإصلاح والتجربة، مع وثيقة ضمان رقمية معتمدة.",
    icon: "badge-check",
    footnote: "ضمان يصل إلى 6 أشهر",
    footnoteIcon: "shield",
    tone: "teal",
  },
];

export const valueProps: ValueProp[] = [
  {
    title: "طلبات سهلة وسريعة",
    description:
      "واجهة استخدام مصممة خصيصاً للهاتف المحمول للتسجيل الفوري بدون شاشات تسجيل معقدة أو خطوات غير ضرورية.",
    icon: "gauge",
    tone: "mint",
  },
  {
    title: "مساعد ذكي AI",
    description:
      "يساعدك في توصيف العطل بدقة واقتراح الخطوات الاحترازية الفورية لتجنب تلف الجهاز قبل وصول الفني إليك.",
    icon: "bot",
    tone: "sky",
  },
  {
    title: "تسعير استرشادي شفاف",
    description:
      "لا توجد مصاريف خفية أو مفاجآت. تعرّف على نطاق التكلفة التقريبي لقطع الغيار والمصنعية قبل بدء الفحص.",
    icon: "receipt",
    tone: "mint",
  },
  {
    title: "فنيون وورش محلية",
    description:
      "شبكة من أبناء أسوان من أصحاب الحرف والمهارات المعتمدة لضمان أمانك التام ودعم الاقتصاد المحلي في محافظتنا.",
    icon: "handshake",
    tone: "sky",
  },
];

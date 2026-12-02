import type {
  Guarantee,
  PricingFactor,
  SafetyTip,
  ServiceDetail,
  SpecItem,
} from "@/types";
import { getService } from "./services";

/* ==========================================================================
   Service detail content for /services/[slug].
   `smartphones` mirrors the mockup 1:1. The other services share sensible
   defaults (safety tips, pricing factors, guarantees) and override what is
   specific to them, so every catalog card has a complete detail page.
   ========================================================================== */

const defaultGuarantees: Guarantee[] = [
  {
    title: "ضمان الفني المعتمد حتى 30 يوماً",
    description: "استبدال أو استرداد عند ظهور عيوب صناعة",
    icon: "badge-check",
  },
  {
    title: "تسعير مكتوب قبل البدء",
    description: "لا يبدأ الفني أي فك أو تركيب قبل موافقتك",
    icon: "receipt",
  },
  {
    title: "قطع غيار موثقة",
    description: "تسليم القطع القديمة المستبدلة لك",
    icon: "package",
  },
];

const defaultSafetyTips: SafetyTip[] = [
  {
    title: "افصل الجهاز عن الكهرباء",
    description: "افصل مصدر التيار فوراً عند ملاحظة رائحة احتراق أو شرر لحمايتك ولمنع تفاقم العطل.",
    icon: "plug",
  },
  {
    title: "صوّر العطل إن أمكن",
    description: "فيديو قصير لصوت أو شكل العطل يساعد الفني على التشخيص وتجهيز القطع المناسبة مسبقاً.",
    icon: "scan",
  },
  {
    title: "لا تحاول الفك بنفسك",
    description: "الفك غير المتخصص قد يلغي الضمان أو يتلف أجزاء سليمة ويرفع تكلفة الإصلاح النهائية.",
    icon: "hand",
  },
];

const defaultPricingFactors: PricingFactor[] = [
  {
    title: "ماركة الجهاز وموديله",
    description: "تختلف أسعار قطع الغيار بين الماركات العالمية والمحلية وحسب سنة التصنيع.",
    footnote: "تسعير حسب الموديل",
    footnoteIcon: "tag",
  },
  {
    title: "نوع وجودة قطعة الغيار",
    description: "الأصلية من الوكيل أعلى سعراً من البدائل التجارية المعتمدة، ونوضح لك الفرق قبل التركيب.",
    footnote: "اختيارك للجودة",
    footnoteIcon: "layers",
  },
  {
    title: "مكان الإصلاح",
    description: "بعض الأعطال تُصلح في المنزل، وأخرى تحتاج نقل الجهاز للورشة بأجهزة متخصصة.",
    footnote: "منزل أو ورشة",
    footnoteIcon: "truck",
  },
  {
    title: "تقرير الفحص الفني الأولي",
    description: "يحدد الفني المعتمد حجم العطل الفعلي ويرسل لك السعر النهائي قبل أي بدء في العمل.",
    footnote: "موافقة مسبقة على السعر",
    footnoteIcon: "file-check",
  },
];

const defaultSpecs = (duration: string, warranty: string, place: string): SpecItem[] => [
  { label: "المدة التقديرية", value: duration, icon: "timer" },
  { label: "ضمان معتمد", value: warranty, icon: "badge-check" },
  { label: "مكان الإصلاح", value: place, icon: "house" },
  { label: "معايرة واختبار", value: "تجربة شاملة قبل التسليم", icon: "scan" },
];

const defaultTestimonial = {
  name: "محمود عبد الرازق",
  location: "شارع السوق، مدينة أسوان",
  initials: "مع",
  rating: 5,
  quote:
    "تجربة ممتازة جداً؛ الفني وصل في ميعاده، وشرح لي العطل والسعر قبل ما يبدأ، والجهاز رجع يشتغل كأنه جديد. أنصح بالمنصة لكل أهالي أسوان.",
};

const details: ServiceDetail[] = [
  /* ---------------- Smartphones (matches mockup) ---------------- */
  {
    slug: "smartphones",
    breadcrumbLabel: "تصليح واستبدال الشاشات",
    eyebrow: "صيانة الأجهزة الذكية والألواح اللمسية",
    heroTitle: "تصليح واستبدال شاشات الهواتف الذكية",
    heroDescription:
      "خدمة احترافية لعلاج كافة مشاكل الزجاج واللمس والعرض بدقة فائقة داخل غرف عزل خالية من الأتربة، باستخدام شاشات أصلية وشاشات الفئة الأولى (OLED/Super AMOLED/IPS) مع المحافظة على سلامة بصمة الشاشة والحساسات الضوئية.",
    heroTags: ["فنيون معتمدون في أسوان", "قطع غيار مفحوصة 100%"],
    heroImage: {
      slot: "detail-phones-hero",
      alt: "يدا فني بقفازات زرقاء تفكان شاشة هاتف ذكي بأدوات دقيقة",
    },
    specs: [
      { label: "المدة التقديرية", value: "2 - 4 ساعات", icon: "timer" },
      { label: "ضمان معتمد", value: "حتى 30 يوماً", icon: "badge-check" },
      { label: "بيئة التركيب", value: "غرف خالية من الغبار", icon: "sparkles" },
      { label: "معايرة المستشعر", value: "فحص دقيق للبصمة", icon: "fingerprint" },
    ],
    issues: [
      {
        title: "كسر الزجاج الخارجي (الباغة)",
        description:
          "الصورة واضحة تماماً واستجابة اللمس تعمل بكفاءة، لكن هناك شروخ أو كسور بالطبقة الزجاجية السطحية.",
        solution: "كبس باغة خارجية حرارياً وتوفير التكلفة",
        icon: "frame",
        tag: "شائع جداً",
        severity: "very-common",
      },
      {
        title: "توقف أو تهنيج اللمس (Touch)",
        description:
          "عدم استجابة الشاشة لضغطات الأصابع في مناطق معينة، أو نقرات عشوائية تلقائية (Ghost Touch).",
        solution: "تغيير ديجتايزر أو استبدال طقم الشاشة",
        icon: "pointer",
        tag: "عطل وظيفي",
        severity: "functional",
      },
      {
        title: "الشاشة سوداء تماماً مع استمرار الإشعارات",
        description:
          "الجهاز يرن ويهتز وتصل إليه الرسائل بينما تظل الشاشة مطفأة كلياً بسبب تلف لوحة العرض الداخلية.",
        solution: "فحص فلاتة العرض أو استبدال طقم الشاشة كاملاً",
        icon: "sun",
        tag: "عطل حرج",
        severity: "critical",
      },
      {
        title: "خطوط ملونة أو بقع حبر وبكسلات تالفة",
        description:
          "ظهور خطوط رأسية خضراء أو وردية، أو بقعة سوداء تتمدد تدريجياً نتيجة ضغط أو كدمة داخلية.",
        solution: "تركيب شاشة أصلية أو شاشة الفئة الأولى",
        icon: "layers",
        tag: "تلف لوحة OLED",
        severity: "panel",
      },
    ],
    options: [
      {
        id: "glass-only",
        title: "تغيير الباغة (الزجاج الخارجي فقط)",
        description:
          "يتم فصل الزجاج المكسور حرارياً بأحدث ماكينات الليزر وإعادة كبس زجاج أصلي جديد بتقنية الـ OCA داخل غرفة تفريغ هوائي.",
        badge: "أوفر بنسبة تصل إلى 60%",
        badgeTone: "mint",
        features: [
          "الحفاظ على الشاشة اللمسية والألوان الأصلية للمصنع",
          "يشترط سلامة العرض الداخلي وخلوه من البقع والخطوط",
        ],
        costNote: "التكلفة التقريبية: من 450 إلى 1,100 ج.م",
      },
      {
        id: "full-assembly",
        title: "تغيير طقم الشاشة الكامل (Original / High Tier)",
        description:
          "استبدال كامل لوحدة العرض بالزجاج واللمس والإطار، متوفر بخيارات (أصلية خلع توكيل، أو فئة أولى معتمدة بتقنية OLED مطابقة للأصل).",
        badge: "الحل الجذري الموصى به",
        badgeTone: "sky",
        features: [
          "علاج شامل لمشاكل اللمس الميت والخطوط والبكسلات المحترقة",
          "شامل إعادة برمجة TrueTone وحساسات السطوع التلقائي",
        ],
        costNote: "التكلفة التقريبية: تبدأ من 850 ج.م وحتى موديلات Flagship",
      },
    ],
    safetyTitle: "إرشادات الأمان الهامة قبل تسليم الجهاز للفني",
    safetySubtitle: "نصائح للحفاظ على بياناتك وحماية هاتفك من تفاقم العطل",
    safetyTips: [
      {
        title: "تجنب الضغط على الزجاج",
        description:
          "الضغط بأصابعك على الشروخ الخارجية قد يؤدي إلى انغراس شظايا الزجاج بلوحة OLED السليمة مما يرفع كلفة الإصلاح.",
        icon: "hand",
      },
      {
        title: "أخذ نسخة احتياطية (Backup)",
        description:
          "رغم أن استبدال الشاشة لا يمس ذاكرة الهاتف الداخلية، نوصي دائماً بحفظ بياناتك الهامة على السحابة أو جهاز الحاسوب.",
        icon: "backup",
      },
      {
        title: "إبعاد الجهاز عن السوائل والرطوبة",
        description:
          "كسر الزجاج يزيل عازل مقاومة الماء والغبار بالكامل، مما يسهل تسرب الرطوبة للمذربورد والمكونات الداخلية.",
        icon: "droplets",
      },
    ],
    pricingFactors: [
      {
        title: "طراز الهاتف وماركته",
        description:
          "تختلف أسعار قطع الغيار بين أجهزة Apple iPhone، وSamsung Galaxy فئات S وA، وهواتف Xiaomi وOppo.",
        footnote: "تسعير حسب الموديل",
        footnoteIcon: "tag",
      },
      {
        title: "نوع وجودة اللوحة",
        description:
          "الشاشات الأصلية توكيل أو شاشات OLED عالية الدقة تختلف قيمتها عن الشاشات التجارية نوع TFT / In-Cell.",
        footnote: "اختيارك للجودة",
        footnoteIcon: "layers",
      },
      {
        title: "استقامة الشاسيه والهيكل",
        description:
          "انحناء أو التواء الإطار المعدني يتطلب تعديلاً ميكانيكياً دقيقاً لضمان عدم ضغط الهيكل على الشاشة الجديدة.",
        footnote: "سلامة الإطار الخارجي",
        footnoteIcon: "frame",
      },
      {
        title: "تقرير الفحص الفني الأولي",
        description:
          "يقوم الفني المعتمد بفحص الحساسات، بصمة الشاشة، الكاميرا الأمامية، والسماعة وإطلاعك على التكلفة قبل البدء.",
        footnote: "موافقة مسبقة على السعر",
        footnoteIcon: "file-check",
      },
    ],
    faqTitle: "الأسئلة الشائعة حول صيانة شاشات الهواتف",
    faqs: [
      {
        question: "كم يستغرق استبدال شاشة الهاتف في مراكز FixIt بأسوان؟",
        answer:
          "يستغرق استبدال طقم الشاشة الكامل ما بين ساعتين إلى 3 ساعات في المتوسط بمجرد تسليم الجهاز للورشة المعتمدة. أما تغيير الباغة الخارجية فقد يتطلب من 3 إلى 5 ساعات لإتمام عملية التسخين، إزالة الغراء القديم، والكبس بغرفة التفريغ مع اختبارات الجودة الدقيقة.",
      },
      {
        question: "هل يؤدي تصليح أو استبدال الشاشة إلى حذف الصور أو البيانات المخزنة؟",
        answer:
          "لا، عملية استبدال الشاشة لا تتعامل مع ذاكرة الهاتف الداخلية إطلاقاً، وتبقى جميع صورك وبياناتك كما هي. ومع ذلك ننصح دائماً بأخذ نسخة احتياطية قبل تسليم أي جهاز للصيانة.",
      },
      {
        question: "ما هي تفاصيل وثيقة الضمان المقدمة مع الشاشة الجديدة؟",
        answer:
          "تحصل على وثيقة ضمان رقمية من المنصة تغطي عيوب الصناعة في الشاشة (اللمس، العرض، البكسلات) لمدة تصل إلى 30 يوماً، ولا يشمل الضمان الكسر الناتج عن السقوط أو دخول السوائل.",
      },
      {
        question: "هل تتوفر خدمة استلام وتسليم الهاتف من باب المنزل داخل أسوان؟",
        answer:
          "نعم، تتوفر خدمة الاستلام والتسليم داخل مدينة أسوان وكوم أمبو مقابل رسوم رمزية تظهر لك قبل تأكيد الطلب، مع إمكانية تتبع حالة الجهاز لحظة بلحظة.",
      },
    ],
    quote: {
      priceFrom: 600,
      priceNote: "حسب نوع الموديل",
      guarantees: [
        {
          title: "ضمان الفني المعتمد حتى 30 يوماً",
          description: "استبدال أو استرداد عند ظهور عيوب صناعة",
          icon: "badge-check",
        },
        {
          title: "إصلاح سريع: خلال 2 إلى 4 ساعات",
          description: "تسليم في نفس اليوم لمعظم الهواتف",
          icon: "clock",
        },
        {
          title: "فحص مجاني شامل للحساسات",
          description: "معايرة بصمة الإصبع والكاميرا السيلفي",
          icon: "wrench",
        },
      ],
      deviceFieldLabel: "ماركة الجهاز",
      deviceOptions: ["Apple (آيفون)", "Samsung (سامسونج)", "Xiaomi (شاومي)", "Oppo (أوبو)", "Realme (ريلمي)", "Huawei (هواوي)", "ماركة أخرى"],
    },
    testimonial: {
      name: "محمود عبد الرازق",
      location: "شارع السوق، مدينة أسوان",
      initials: "مع",
      rating: 5,
      quote:
        "غيرت باغة شاشة سامسونج S24 في ورشة بكوم أمبو تابعة للمنصة، استلمت الجهاز بعد ساعتين وبصمة الشاشة شغالة كأنه جديد بدون أي فقاعات أو أثر للكسر، ووفرت أكثر من نص سعر الشاشة كاملة!",
    },
  },

  /* ---------------- Laptops ---------------- */
  {
    slug: "laptops",
    breadcrumbLabel: "صيانة اللابتوب والكمبيوتر",
    eyebrow: "صيانة الحواسيب المحمولة والمكتبية",
    heroTitle: "صيانة اللابتوب والكمبيوتر باحترافية",
    heroDescription:
      "تشخيص دقيق لأعطال اللوحة الأم والشاشات والكيبورد، صيانة أنظمة التبريد وتغيير المعجون الحراري، وترقية الرامات وأقراص SSD لتسريع جهازك بأمان على بياناتك.",
    heroTags: ["فنيون معتمدون في أسوان", "حماية كاملة لبياناتك"],
    heroImage: { slot: "detail-laptops-hero", alt: "فني يصلح اللوحة الأم للابتوب مفتوح" },
    specs: defaultSpecs("1 - 3 أيام عمل", "حتى 60 يوماً", "ورشة أو منزل"),
    issues: [
      {
        title: "سخونة زائدة وصوت مروحة عالٍ",
        description: "الجهاز يسخن بسرعة ويفصل فجأة أثناء العمل أو الألعاب بسبب انسداد مسارات التبريد.",
        solution: "تنظيف شامل وتغيير المعجون الحراري",
        icon: "thermometer",
        tag: "شائع جداً",
        severity: "very-common",
      },
      {
        title: "بطء شديد في التشغيل",
        description: "الويندوز يستغرق دقائق للإقلاع والبرامج تتجمد بسبب قرص HDD قديم أو رامات غير كافية.",
        solution: "ترقية SSD وزيادة الرامات",
        icon: "gauge",
        tag: "عطل وظيفي",
        severity: "functional",
      },
      {
        title: "الجهاز لا يعمل نهائياً",
        description: "لا توجد أي إضاءة أو استجابة عند الضغط على زر التشغيل حتى مع توصيل الشاحن.",
        solution: "فحص دائرة الباور وإصلاح المذربورد",
        icon: "cpu",
        tag: "عطل حرج",
        severity: "critical",
      },
      {
        title: "شاشة مكسورة أو مفصلات تالفة",
        description: "كسر في الشاشة أو ارتخاء وكسر المفصلات مما يهدد سلامة فلاتة العرض.",
        solution: "تغيير الشاشة وإصلاح المفصلات والإطار",
        icon: "monitor",
        tag: "تلف الشاشة",
        severity: "panel",
      },
    ],
    options: [
      {
        id: "maintenance",
        title: "باقة الصيانة الدورية",
        description: "تنظيف داخلي كامل، تغيير المعجون الحراري، فحص البطارية وتحديث التعريفات.",
        badge: "الأكثر طلباً",
        badgeTone: "mint",
        features: ["تحسين ملحوظ في الحرارة والأداء", "فحص شامل لصحة القرص والبطارية"],
        costNote: "التكلفة التقريبية: من 350 إلى 600 ج.م",
      },
      {
        id: "board-repair",
        title: "إصلاح اللوحة الأم (Motherboard)",
        description: "تشخيص على مستوى المكونات وإصلاح دوائر الباور والشحن والجرافيك.",
        badge: "الحل الجذري للأعطال الحرجة",
        badgeTone: "sky",
        features: ["إصلاح على مستوى الشريحة بدل تغيير البورد", "اختبار ضغط لمدة 24 ساعة قبل التسليم"],
        costNote: "التكلفة التقريبية: تبدأ من 900 ج.م حسب العطل",
      },
    ],
    safetyTitle: "إرشادات هامة قبل تسليم الجهاز",
    safetySubtitle: "احمِ بياناتك وتجنب تفاقم العطل",
    safetyTips: [
      {
        title: "انسخ ملفاتك المهمة",
        description: "احفظ ملفاتك الهامة على السحابة أو قرص خارجي قبل التسليم كإجراء احترازي.",
        icon: "backup",
      },
      defaultSafetyTips[0],
      defaultSafetyTips[2],
    ],
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة اللابتوب",
    faqs: [
      {
        question: "هل يمكن إصلاح اللابتوب في المنزل؟",
        answer: "أعمال التنظيف والترقيات البسيطة يمكن إجراؤها في المنزل، أما إصلاح اللوحة الأم فيتم في الورشة المعتمدة.",
      },
      {
        question: "هل بياناتي آمنة أثناء الصيانة؟",
        answer: "نعم، يلتزم الفنيون المعتمدون بسياسة خصوصية صارمة، ولا يتم الاطلاع على ملفاتك أو نسخها.",
      },
      {
        question: "كم يستغرق تركيب SSD ونقل النظام؟",
        answer: "عادة من ساعة إلى ساعتين مع نقل النظام والبيانات بالكامل دون فقدان أي ملفات.",
      },
    ],
    quote: {
      priceFrom: 700,
      priceNote: "حسب نوع العطل",
      guarantees: defaultGuarantees,
      deviceFieldLabel: "ماركة الجهاز",
      deviceOptions: ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple MacBook", "كمبيوتر مكتبي", "ماركة أخرى"],
    },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Refrigerators ---------------- */
  {
    slug: "refrigerators",
    breadcrumbLabel: "صيانة الثلاجات والديب فريزر",
    eyebrow: "أجهزة التبريد المنزلية",
    heroTitle: "صيانة وإصلاح الثلاجات والديب فريزر",
    heroDescription:
      "فحص منزلي مباشر لمعالجة ضعف التبريد، شحن الفريون الأصلي، تغيير الكمبروسر والترموستات وعزل الأبواب، مع ضمان معتمد على الموتور وقطع الغيار.",
    heroTags: ["زيارة منزلية خلال 4 ساعات", "فريون أصلي مختوم"],
    heroImage: { slot: "detail-fridges-hero", alt: "فني يفحص ضغط الفريون لثلاجة منزلية" },
    specs: defaultSpecs("زيارة خلال 4 ساعات", "حتى 6 أشهر", "في المنزل"),
    issues: [
      {
        title: "ضعف التبريد",
        description: "الثلاجة تعمل لكن التبريد ضعيف والأطعمة لا تحتفظ ببرودتها.",
        solution: "كشف تسريب وشحن فريون",
        icon: "thermometer",
        tag: "شائع جداً",
        severity: "very-common",
      },
      {
        title: "تراكم الثلج في الفريزر",
        description: "تكوّن طبقات ثلج كثيفة رغم أن الجهاز نوفروست.",
        solution: "تغيير الهيتر أو التايمر أو السنسور",
        icon: "snowflake",
        tag: "عطل وظيفي",
        severity: "functional",
      },
      {
        title: "الموتور لا يعمل",
        description: "الإضاءة تعمل لكن لا يوجد صوت للموتور ولا تبريد نهائياً.",
        solution: "فحص الريليه أو تغيير الكمبروسر",
        icon: "zap",
        tag: "عطل حرج",
        severity: "critical",
      },
      {
        title: "تسريب مياه أسفل الثلاجة",
        description: "مياه متجمعة على الأرض أو داخل درج الخضار.",
        solution: "تسليك مجرى الصرف وتغيير الجوانات",
        icon: "droplets",
        tag: "تسريب",
        severity: "panel",
      },
    ],
    options: [
      {
        id: "gas",
        title: "كشف تسريب وشحن فريون",
        description: "تحديد مكان التسريب بدقة، لحامه، ثم الشحن بالكمية المضبوطة حسب الموديل.",
        badge: "الحل الأسرع",
        badgeTone: "mint",
        features: ["فريون أصلي مختوم", "اختبار الضغط قبل وبعد الشحن"],
        costNote: "التكلفة التقريبية: من 600 إلى 1,200 ج.م",
      },
      {
        id: "compressor",
        title: "تغيير الموتور (الضاغط الأصلي)",
        description: "استبدال الكمبروسر التالف بآخر أصلي جديد شامل التركيب والفريون.",
        badge: "ضمان 6 أشهر على الموتور",
        badgeTone: "sky",
        features: ["موتور أصلي بفاتورة", "شامل اللحام والتفريغ والشحن"],
        costNote: "التكلفة التقريبية: حوالي 5,000 ج.م",
      },
    ],
    safetyTitle: "إرشادات قبل زيارة الفني",
    safetySubtitle: "خطوات بسيطة تحمي جهازك وطعامك",
    safetyTips: [
      {
        title: "انقل الأطعمة سريعة التلف",
        description: "انقل اللحوم والألبان لمكان بارد بديل لحين انتهاء الإصلاح.",
        icon: "package",
      },
      defaultSafetyTips[0],
      {
        title: "اترك مسافة خلف الثلاجة",
        description: "يسهل ذلك على الفني الوصول للموتور والمكثف ويقلل وقت الزيارة.",
        icon: "arrow-left-right",
      },
    ],
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة الثلاجات",
    faqs: [
      {
        question: "هل الكشف المنزلي مجاني؟",
        answer: "رسوم الكشف تبدأ من 400 ج.م وتُخصم من قيمة الإصلاح في حال الموافقة على تنفيذه.",
      },
      {
        question: "كم يدوم شحن الفريون؟",
        answer: "إذا تم لحام مكان التسريب بشكل صحيح، يدوم الشحن لسنوات دون الحاجة لإعادته.",
      },
      {
        question: "هل تتعاملون مع الثلاجات الكبيرة (سايد باي سايد)؟",
        answer: "نعم، لدينا فنيون متخصصون في الثلاجات الكبيرة والإنفرتر بمختلف الماركات.",
      },
    ],
    quote: {
      priceFrom: 400,
      priceNote: "رسوم الكشف المنزلي",
      guarantees: defaultGuarantees,
      deviceFieldLabel: "نوع الجهاز",
      deviceOptions: ["ثلاجة نوفروست", "ثلاجة ديفروست", "ديب فريزر", "سايد باي سايد", "ثلاجة إنفرتر"],
    },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Washing machines ---------------- */
  {
    slug: "washing-machines",
    breadcrumbLabel: "صيانة الغسالات الأوتوماتيك",
    eyebrow: "الغسالات وغسالات الأطباق",
    heroTitle: "صيانة الغسالات الأوتوماتيك وفوق الأوتوماتيك",
    heroDescription:
      "حل مشكلات عدم العصر، صوت الحلة العالي، تسريب المياه وتلف كارتات التشغيل الإلكترونية بقطع غيار معتمدة وفحص منزلي فوري.",
    heroTags: ["زيارة منزلية فورية", "قطع غيار معتمدة"],
    heroImage: { slot: "detail-washers-hero", alt: "فني يفحص حلة غسالة أوتوماتيك" },
    specs: defaultSpecs("زيارة منزلية فورية", "90 يوماً على القطع", "في المنزل"),
    issues: [
      { title: "الغسالة لا تعصر", description: "تنتهي الدورة والملابس مبللة بالكامل.", solution: "فحص الموتور والسير والكارتة", icon: "washer", tag: "شائع جداً", severity: "very-common" },
      { title: "صوت عالٍ واهتزاز شديد", description: "طرقعة أو صوت احتكاك أثناء العصر.", solution: "تغيير رولمان البلي والمساعدين", icon: "waves", tag: "عطل وظيفي", severity: "functional" },
      { title: "الغسالة لا تعمل نهائياً", description: "لا تستجيب الشاشة أو الأزرار.", solution: "إصلاح أو تغيير كارتة التشغيل", icon: "cpu", tag: "عطل حرج", severity: "critical" },
      { title: "تسريب مياه من الباب", description: "مياه تتسرب أثناء الغسيل من حول الباب.", solution: "تغيير كاوتش الباب", icon: "droplets", tag: "تسريب", severity: "panel" },
    ],
    options: [
      { id: "parts", title: "تغيير قطعة محددة", description: "استبدال القطعة التالفة فقط بعد التشخيص (طلمبة، كاوتش، سير).", badge: "الأوفر", badgeTone: "mint", features: ["إصلاح في نفس الزيارة غالباً", "ضمان 90 يوماً على القطعة"], costNote: "التكلفة التقريبية: من 350 إلى 900 ج.م" },
      { id: "board", title: "إصلاح كارتة التشغيل", description: "إصلاح الكارتة على مستوى المكونات بدلاً من تغييرها بالكامل.", badge: "توفير حتى 50%", badgeTone: "sky", features: ["اختبار كامل لكل البرامج", "حماية من تذبذب الكهرباء"], costNote: "التكلفة التقريبية: تبدأ من 700 ج.م" },
    ],
    safetyTitle: "إرشادات قبل زيارة الفني",
    safetySubtitle: "لحمايتك وتسهيل التشخيص",
    safetyTips: defaultSafetyTips,
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة الغسالات",
    faqs: [
      { question: "هل تصلحون غسالات الأطباق؟", answer: "نعم، يتوفر فنيون متخصصون في غسالات الأطباق بمختلف الماركات." },
      { question: "هل يتم خصم رسوم الكشف؟", answer: "تُخصم رسوم الكشف من قيمة الإصلاح عند الموافقة على تنفيذه." },
      { question: "هل تتوفر قطع غيار أصلية؟", answer: "نعم، نوفر قطعاً أصلية وبدائل معتمدة ونوضح لك الفرق في السعر قبل التركيب." },
    ],
    quote: { priceFrom: 350, priceNote: "رسوم الكشف المنزلي", guarantees: defaultGuarantees, deviceFieldLabel: "نوع الغسالة", deviceOptions: ["أوتوماتيك تحميل أمامي", "أوتوماتيك تحميل علوي", "فوق أوتوماتيك", "غسالة أطباق"] },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Air conditioners ---------------- */
  {
    slug: "air-conditioners",
    breadcrumbLabel: "صيانة وشحن التكييفات",
    eyebrow: "طوارئ صيف أسوان",
    heroTitle: "صيانة وشحن التكييفات",
    heroDescription:
      "خدمة أساسية لمواجهة حرارة الصيف الأسواني: غسيل عميق للوحدات الداخلية والخارجية، كشف تسريب الفريون وتعبئة R410/R22، وإصلاح الكباس وكارتات التحكم.",
    heroTags: ["استجابة عاجلة 30 دقيقة", "فريون أصلي"],
    heroImage: { slot: "detail-ac-hero", alt: "فني يغسل الوحدة الخارجية لتكييف" },
    specs: defaultSpecs("1 - 2 ساعة", "حتى 90 يوماً", "في الموقع"),
    issues: [
      { title: "التكييف ينفث هواءً دافئاً", description: "الوحدة تعمل لكن الهواء غير بارد.", solution: "كشف تسريب وشحن فريون", icon: "thermometer", tag: "شائع جداً", severity: "very-common" },
      { title: "تسريب مياه من الوحدة الداخلية", description: "تنقيط مياه على الحائط أو الأرض.", solution: "تسليك خرطوم الصرف وتنظيف الصينية", icon: "droplets", tag: "عطل وظيفي", severity: "functional" },
      { title: "الكباس لا يعمل", description: "المروحة تعمل لكن الوحدة الخارجية متوقفة.", solution: "تغيير الكابستور أو فحص الكباس", icon: "zap", tag: "عطل حرج", severity: "critical" },
      { title: "رائحة كريهة أو أتربة", description: "رائحة عفن عند التشغيل وضعف في تدفق الهواء.", solution: "غسيل عميق وتعقيم", icon: "air-vent", tag: "نظافة", severity: "panel" },
    ],
    options: [
      { id: "clean", title: "باقة الغسيل العميق", description: "غسيل الوحدتين الداخلية والخارجية بالضغط مع تعقيم وتنظيف الفلاتر.", badge: "موصى بها قبل الصيف", badgeTone: "mint", features: ["تحسين التبريد وتوفير الكهرباء", "فحص ضغط الفريون مجاناً"], costNote: "التكلفة التقريبية: من 450 إلى 700 ج.م" },
      { id: "gas", title: "كشف تسريب وشحن فريون", description: "تحديد مكان التسريب ولحامه ثم الشحن بالكمية الصحيحة.", badge: "الحل الجذري", badgeTone: "sky", features: ["فريون R410 / R22 أصلي", "ضمان 90 يوماً على الشحن"], costNote: "التكلفة التقريبية: من 800 إلى 1,600 ج.م" },
    ],
    safetyTitle: "إرشادات قبل زيارة الفني",
    safetySubtitle: "لحمايتك وحماية الوحدة",
    safetyTips: defaultSafetyTips,
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة التكييفات",
    faqs: [
      { question: "كم مرة أحتاج لغسيل التكييف؟", answer: "في أسوان ننصح بالغسيل مرتين سنوياً: قبل الصيف وفي منتصفه بسبب الأتربة والاستخدام المكثف." },
      { question: "هل تتوفر خدمة الطوارئ ليلاً؟", answer: "نعم، تتوفر استجابة عاجلة في مدينة أسوان خلال موسم الصيف." },
      { question: "هل تركبون تكييفات جديدة؟", answer: "نعم، تتوفر خدمات التركيب والنقل عبر فنيين معتمدين." },
    ],
    quote: { priceFrom: 450, priceNote: "غسيل وصيانة", guarantees: defaultGuarantees, deviceFieldLabel: "قدرة التكييف", deviceOptions: ["1.5 حصان", "2.25 حصان", "3 حصان", "5 حصان", "تكييف مركزي"] },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Smart TV ---------------- */
  {
    slug: "smart-tv",
    breadcrumbLabel: "صيانة الشاشات الذكية",
    eyebrow: "الشاشات والتلفزيونات",
    heroTitle: "صيانة الشاشات الذكية (LED / Smart)",
    heroDescription:
      "حل مشكلات الإضاءة الخلفية (صوت بدون صورة)، تلف كروت الباور والمين بورد وT-Con، وتحديث السوفتوير لجميع الماركات العالمية مع خدمة استلام وتوصيل.",
    heroTags: ["خدمة استلام وتوصيل", "قطع غيار مفحوصة"],
    heroImage: { slot: "detail-tv-hero", alt: "فني يستبدل مساطر الليد لشاشة تلفزيون" },
    specs: defaultSpecs("1 - 2 يوم عمل", "حتى 90 يوماً", "ورشة مع توصيل"),
    issues: [
      { title: "صوت بدون صورة", description: "الشاشة سوداء بينما الصوت يعمل.", solution: "تغيير مساطر الليد", icon: "tv", tag: "شائع جداً", severity: "very-common" },
      { title: "الشاشة لا تعمل", description: "لا توجد إضاءة الاستعداد ولا استجابة للريموت.", solution: "إصلاح كارتة الباور", icon: "zap", tag: "عطل حرج", severity: "critical" },
      { title: "مشاكل مخارج HDMI", description: "عدم التعرف على الرسيفر أو الأجهزة الخارجية.", solution: "تغيير المخرج أو إصلاح المين بورد", icon: "cable", tag: "عطل وظيفي", severity: "functional" },
      { title: "خطوط أو صورة مشوشة", description: "خطوط رأسية أو ألوان غير طبيعية.", solution: "فحص T-Con أو الفلاتات", icon: "layers", tag: "تلف اللوحة", severity: "panel" },
    ],
    options: [
      { id: "backlight", title: "تغيير مساطر الإضاءة", description: "استبدال مساطر الليد التالفة بأخرى أصلية مطابقة للموديل.", badge: "الأكثر شيوعاً", badgeTone: "mint", features: ["إعادة سطوع الشاشة بالكامل", "ضمان 90 يوماً"], costNote: "التكلفة التقريبية: من 550 إلى 1,500 ج.م" },
      { id: "board", title: "إصلاح الكروت الإلكترونية", description: "إصلاح كارتة الباور أو المين بورد على مستوى المكونات.", badge: "توفير مقارنة بالتغيير", badgeTone: "sky", features: ["اختبار تشغيل متواصل قبل التسليم", "تحديث السوفتوير مجاناً"], costNote: "التكلفة التقريبية: تبدأ من 600 ج.م" },
    ],
    safetyTitle: "إرشادات قبل تسليم الشاشة",
    safetySubtitle: "لحماية اللوحة من الكسر أثناء النقل",
    safetyTips: [
      { title: "لا تضغط على سطح الشاشة", description: "الضغط على اللوحة قد يتلف طبقات العرض الداخلية بشكل دائم.", icon: "hand" },
      defaultSafetyTips[0],
      { title: "انقلها بشكل رأسي", description: "احمل الشاشة دائماً بشكل رأسي لتجنب انحناء اللوحة.", icon: "truck" },
    ],
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة الشاشات",
    faqs: [
      { question: "هل يمكن إصلاح الشاشة المكسورة؟", answer: "كسر اللوحة نفسها غالباً يتطلب تغييرها، وسنوضح لك إن كان الإصلاح مجدياً اقتصادياً." },
      { question: "هل تتوفر خدمة الاستلام من المنزل؟", answer: "نعم، داخل مدينة أسوان وكوم أمبو وإدفو ونصر النوبة." },
      { question: "كم تستغرق الصيانة؟", answer: "من يوم إلى يومي عمل في أغلب الحالات حسب توفر القطعة." },
    ],
    quote: { priceFrom: 550, priceNote: "حسب المقاس والعطل", guarantees: defaultGuarantees, deviceFieldLabel: "ماركة الشاشة", deviceOptions: ["Samsung", "LG", "Sony", "Toshiba", "TCL", "Tornado", "ماركة أخرى"] },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Electrical & plumbing ---------------- */
  {
    slug: "electrical-plumbing",
    breadcrumbLabel: "الكهرباء والسباكة",
    eyebrow: "الصيانة المنزلية العامة",
    heroTitle: "الصيانة الكهربائية والسباكة المنزلية",
    heroDescription:
      "معالجة فورية للالتماسات الكهربائية، إصلاح لوحات التوزيع، تركيب وصيانة سخانات المياه، ومواتير رفع المياه وكشف تسريبات السباكة بأحدث الأجهزة.",
    heroTags: ["طوارئ 24/7", "فنيون مرخصون"],
    heroImage: { slot: "detail-electrical-hero", alt: "فني كهرباء يفحص لوحة توزيع منزلية" },
    specs: defaultSpecs("خلال ساعة", "حتى 60 يوماً", "في المنزل"),
    issues: [
      { title: "فصل متكرر للكهرباء", description: "القاطع يفصل باستمرار عند تشغيل أجهزة معينة.", solution: "فحص الأحمال وإصلاح الالتماس", icon: "zap", tag: "شائع جداً", severity: "very-common" },
      { title: "السخان لا يسخن", description: "المياه باردة رغم تشغيل السخان.", solution: "تغيير الهيتر أو الترموستات", icon: "thermometer", tag: "عطل وظيفي", severity: "functional" },
      { title: "رائحة احتراق من الأفياش", description: "سخونة أو اسوداد حول البرايز.", solution: "تغيير الأسلاك والبرايز فوراً", icon: "shield-alert", tag: "عطل حرج", severity: "critical" },
      { title: "تسريب مياه خفي", description: "رطوبة في الحوائط أو ارتفاع فاتورة المياه.", solution: "كشف تسريب بالأجهزة بدون تكسير", icon: "droplets", tag: "تسريب", severity: "panel" },
    ],
    options: [
      { id: "repair", title: "إصلاح فوري للعطل", description: "زيارة طارئة لتحديد العطل وإصلاحه في نفس الزيارة.", badge: "استجابة سريعة", badgeTone: "mint", features: ["متاح على مدار الساعة", "تسعير قبل التنفيذ"], costNote: "التكلفة التقريبية: من 200 إلى 600 ج.م" },
      { id: "inspection", title: "فحص شامل للشبكة", description: "مراجعة كاملة للوحة التوزيع والأسلاك أو شبكة السباكة.", badge: "وقاية طويلة المدى", badgeTone: "sky", features: ["تقرير مكتوب بالملاحظات", "خطة إصلاح بالأولويات"], costNote: "التكلفة التقريبية: تبدأ من 500 ج.م" },
    ],
    safetyTitle: "إرشادات أمان عاجلة",
    safetySubtitle: "لحين وصول الفني",
    safetyTips: [
      { title: "افصل القاطع الرئيسي", description: "عند وجود شرر أو رائحة احتراق افصل الكهرباء من اللوحة الرئيسية فوراً.", icon: "plug" },
      { title: "أغلق المحبس العمومي", description: "في حالة تسريب كبير أغلق محبس المياه الرئيسي لمنع تلف الأثاث.", icon: "droplets" },
      defaultSafetyTips[2],
    ],
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول الكهرباء والسباكة",
    faqs: [
      { question: "هل الخدمة متاحة ليلاً؟", answer: "نعم، خدمة الطوارئ متاحة على مدار الساعة داخل مدينة أسوان." },
      { question: "هل كشف التسريب يحتاج تكسير؟", answer: "نستخدم أجهزة كشف حديثة لتحديد مكان التسريب بدقة وتقليل التكسير للحد الأدنى." },
      { question: "هل توفرون الخامات؟", answer: "نعم، ويمكنك أيضاً توفير الخامات بنفسك مع احتساب المصنعية فقط." },
    ],
    quote: { priceFrom: 200, priceNote: "رسوم الزيارة", guarantees: defaultGuarantees, deviceFieldLabel: "نوع الخدمة", deviceOptions: ["كهرباء", "سباكة", "سخان مياه", "موتور رفع مياه"] },
    testimonial: defaultTestimonial,
  },

  /* ---------------- Small appliances ---------------- */
  {
    slug: "small-appliances",
    breadcrumbLabel: "صيانة الأجهزة الصغيرة",
    eyebrow: "الميكروويف والأجهزة المنزلية الصغيرة",
    heroTitle: "صيانة الميكروويف والأجهزة المنزلية الصغيرة",
    heroDescription:
      "إصلاح أفران المايكروويف (الماجنترون ومفاتيح التحكم)، المكانس الكهربائية، القلايات الهوائية، الخلاطات ومحضرات الطعام والمكاوي البخارية.",
    heroTags: ["تسليم في الورشة أو بالمنزل", "قطع غيار مضمونة"],
    heroImage: { slot: "detail-small-appliances-hero", alt: "فني يصلح فرن مايكروويف" },
    specs: defaultSpecs("1 - 2 يوم عمل", "حتى 60 يوماً", "ورشة أو منزل"),
    issues: [
      { title: "الميكروويف لا يسخن", description: "الطبق يدور والإضاءة تعمل لكن الطعام يبقى بارداً.", solution: "تغيير الماجنترون أو الديود", icon: "microwave", tag: "شائع جداً", severity: "very-common" },
      { title: "المكنسة ضعيفة الشفط", description: "صوت الموتور طبيعي لكن الشفط ضعيف.", solution: "تنظيف المسارات وتغيير الفلتر أو الموتور", icon: "air-vent", tag: "عطل وظيفي", severity: "functional" },
      { title: "شرر داخل الميكروويف", description: "ظهور شرر أو صوت طقطقة أثناء التشغيل.", solution: "تغيير لوح الميكا وفحص الدائرة", icon: "zap", tag: "عطل حرج", severity: "critical" },
      { title: "القلاية لا تصل للحرارة", description: "الطهي يستغرق وقتاً طويلاً والحرارة غير كافية.", solution: "تغيير عنصر التسخين أو الحساس", icon: "cooking-pot", tag: "عطل حراري", severity: "panel" },
    ],
    options: [
      { id: "repair", title: "إصلاح القطعة التالفة", description: "تشخيص دقيق وتغيير القطعة التالفة فقط.", badge: "الأوفر", badgeTone: "mint", features: ["تسليم خلال يوم أو يومين", "ضمان على القطعة"], costNote: "التكلفة التقريبية: من 180 إلى 650 ج.م" },
      { id: "service", title: "صيانة شاملة", description: "تنظيف داخلي كامل وفحص كل الدوائر والأمان الكهربائي.", badge: "يطيل عمر الجهاز", badgeTone: "sky", features: ["فحص العزل والأمان", "اختبار تشغيل كامل"], costNote: "التكلفة التقريبية: تبدأ من 300 ج.م" },
    ],
    safetyTitle: "إرشادات قبل تسليم الجهاز",
    safetySubtitle: "لحمايتك من مخاطر الكهرباء والحرارة",
    safetyTips: defaultSafetyTips,
    pricingFactors: defaultPricingFactors,
    faqTitle: "الأسئلة الشائعة حول صيانة الأجهزة الصغيرة",
    faqs: [
      { question: "هل إصلاح الأجهزة الصغيرة مجدٍ اقتصادياً؟", answer: "يخبرك الفني بعد الفحص إن كانت تكلفة الإصلاح أقل بوضوح من سعر جهاز جديد قبل البدء." },
      { question: "هل يمكن تسليم الجهاز في الورشة؟", answer: "نعم، ويمكنك اختيار خدمة الاستلام من المنزل مقابل رسوم رمزية." },
      { question: "هل الماجنترون الجديد مضمون؟", answer: "نعم، يشمل ضمان المنصة القطعة المركبة ضد عيوب الصناعة." },
    ],
    quote: { priceFrom: 180, priceNote: "حسب الجهاز", guarantees: defaultGuarantees, deviceFieldLabel: "نوع الجهاز", deviceOptions: ["ميكروويف", "فرن كهربائي", "مكنسة كهربائية", "قلاية هوائية", "خلاط / محضر طعام", "مكواة بخار"] },
    testimonial: defaultTestimonial,
  },
];

export const getServiceDetail = (slug: string) => details.find((d) => d.slug === slug);

/** Slugs that have a detail page (used by generateStaticParams). */
export const serviceDetailSlugs = details
  .map((d) => d.slug)
  .filter((slug) => Boolean(getService(slug)));

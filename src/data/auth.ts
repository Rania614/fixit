import type { AuthRole, AuthRoleContent, TrustMetric } from "@/types";

/** Copy for the two login roles (form + side panel switch together). */
export const authRoles: Record<AuthRole, AuthRoleContent> = {
  customer: {
    tabLabel: "عميل (طالب الصيانة)",
    portalBadge: "بوابة أهالي أسوان الكرام",
    submitLabel: { login: "تسجيل الدخول ومتابعة الصيانة", register: "إنشاء الحساب ومتابعة الصيانة" },
    panel: {
      badge: "ضمان أمان معتمد لأهالي أسوان",
      title: "مين يصلّحها في أسوان؟ كل فني معتمد وتحت أمرك!",
      description:
        "سواء كنت في الكورنيش، أطلس، الشلال، كوم أمبو، أو نصر النوبة — نصلك فوراً بأفضل كفاءات الصيانة بأسعار واضحة ومعلنة قبل بدء التصليح.",
      features: [
        {
          title: "متابعة لحظية وتتبع مسار الفني",
          description: "تتبع خطوة بخطوة من تأكيد الموعد وصولاً إلى منزلك وتسليم الجهاز مصلحاً.",
          icon: "trending-up",
        },
        {
          title: "ضمان معتمد من 30 إلى 180 يوماً",
          description: "شهادة ضمان رقمية مسجلة وموثقة في حسابك تشمل قطع الغيار الأصلية والمصنعية.",
          icon: "award",
        },
        {
          title: "تسعير استرشادي شفاف بدون مفاجآت",
          description: "اطلع على التكلفة التقريبية قبل تحرك الفني لضمان منتهى الأمانة والمصداقية.",
          icon: "banknote",
        },
      ],
      review: {
        quote: "«تكييف البيت اتصلح في نفس اليوم بقطع أصلية وضمان 3 شهور، تجربة مريحة جداً لأسوان».",
        name: "م. عبد الرحيم النوبي",
        location: "حي العقاد، أسوان",
        initials: "عن",
        rating: 5,
        photo: { slot: "login-review-customer", alt: "صورة العميل عبد الرحيم النوبي" },
      },
    },
  },
  technician: {
    tabLabel: "فني أو صاحب ورشة",
    portalBadge: "بوابة الفنيين والورش المعتمدة",
    submitLabel: { login: "الدخول إلى لوحة الفني", register: "تقديم طلب الانضمام كفني" },
    panel: {
      badge: "شبكة فنيي أسوان المعتمدين",
      title: "طلبات صيانة يومية مؤكدة من أهالي منطقتك!",
      description:
        "انضم لأكبر شبكة صيانة منزلية في المحافظة، واستقبل طلبات موثقة في تخصصك مع ضمان مستحقاتك وبدون أي اشتراكات شهرية.",
      features: [
        {
          title: "طلبات قريبة منك بنظام الـ GPS",
          description: "نرسل لك الطلبات في نطاق ورشتك فقط لتقليل وقت ومصاريف الانتقال.",
          icon: "navigation",
        },
        {
          title: "مستحقات أسبوعية مضمونة",
          description: "تحويل أرباحك أسبوعياً على المحفظة أو الحساب البنكي بعمولة رمزية عند الإنجاز.",
          icon: "coins",
        },
        {
          title: "خصومات حصرية على قطع الغيار",
          description: "أسعار تجارية مخفضة لدى موردي القطع الأصلية الشركاء في أسوان.",
          icon: "package",
        },
      ],
      review: {
        quote: "«من أول شهر في المنصة الورشة بقت شغالة طول الأسبوع، والفلوس بتوصل في ميعادها».",
        name: "م. أحمد النوبي",
        location: "ورشة تبريد — إدفو",
        initials: "أن",
        rating: 5,
        photo: { slot: "login-review-technician", alt: "صورة الفني أحمد النوبي" },
      },
    },
  },
};

export const authStats: TrustMetric[] = [
  { value: "1,400+", label: "جهاز تم إصلاحه" },
  { value: "+120", label: "فني معتمد بأسوان" },
  { value: "98.4%", label: "معدل الرضا العام" },
];

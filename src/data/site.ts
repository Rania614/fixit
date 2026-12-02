import type { FooterColumn, NavLink } from "@/types";

/** Brand & contact details used by Navbar, Footer, Contact and detail pages. */
export const site = {
  name: "FixIt Aswan",
  tagline: "مين يصلحها؟",
  region: "أسوان",
  summary:
    "المنصة الرقمية الأولى في محافظة أسوان لربط الأهالي والمنشآت بأفضل الفنيين والورش المعتمدة لصيانة الأجهزة المنزلية والإلكترونيات بأسعار شفافة وضمان معتمد.",
  address: "محافظة أسوان، جمهورية مصر العربية",
  /** Vanity hotline + landline (shown together, as in the mockups). */
  hotline: "0100-ASWAN-FIX",
  supportPhone: "097-2345678",
  /** Dial-able number behind the vanity hotline. */
  hotlineTel: "+201002792634",
  whatsapp: "+20 100 279 2634",
  whatsappLink: "https://wa.me/201002792634",
  supportHours: "متاحون يومياً من 9 ص حتى 11 م",
} as const;

/** Central route map — change a path once and every link follows. */
export const routes = {
  home: "/",
  services: "/services",
  request: "/request-repair",
  track: "/track-order",
  contact: "/contact",
  // Phase 3+
  about: "/about",
  faq: "/faq",
  dashboard: "/dashboard",
  login: "/login",
  aiAssistant: "/ai-assistant",
  warranty: "/warranty",
  terms: "/terms",
  privacy: "/privacy",
  /** Technician sign-up lives in the login page's register mode. */
  joinTechnician: "/login?role=technician&mode=register",
} as const;

/** Primary navigation (order matches the Phase 2 mockups). */
export const mainNav: NavLink[] = [
  { label: "الرئيسية", href: routes.home },
  { label: "الخدمات والمنتجات", href: routes.services },
  { label: "من نحن", href: routes.about },
  { label: "اتصل بنا", href: routes.contact },
  { label: "الأسئلة الشائعة", href: routes.faq },
  { label: "تتبع الطلب", href: routes.track },
  { label: "لوحة التحكم", href: routes.dashboard },
];

export const ctaLinks = {
  request: routes.request,
  login: routes.login,
  services: routes.services,
  track: routes.track,
  pricing: "/#pricing",
} as const;

export const footerColumns: FooterColumn[] = [
  {
    title: "روابط سريعة وقانونية",
    links: [
      { label: "الرئيسية", href: routes.home },
      { label: "من نحن", href: routes.about },
      { label: "الخدمات والمنتجات", href: routes.services },
      { label: "اتصل بنا", href: routes.contact },
      { label: "الأسئلة الشائعة", href: routes.faq },
      { label: "الشروط والأحكام", href: routes.terms },
      { label: "سياسة الخصوصية", href: routes.privacy },
    ],
  },
  {
    title: "بوابة العملاء والخدمات",
    links: [
      { label: "لوحة تحكم العميل", href: routes.dashboard },
      { label: "تتبع مراحل الإصلاح", href: routes.track },
      { label: "وثيقة الضمان المعتمد", href: routes.warranty },
      { label: "دليل الأسعار الاسترشادية", href: "/#pricing" },
      { label: "حجز موعد فحص فوري", href: routes.request },
    ],
  },
  {
    title: "بوابة الفنيين ومناطق الخدمة",
    links: [
      { label: "انضم كفني معتمد", href: routes.joinTechnician },
      { label: "لوحة تحكم الفني", href: "/technicians/dashboard" },
      { label: "لوحة الإدارة المركزية", href: "/admin" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "الشروط والأحكام", href: routes.terms },
  { label: "سياسة الخصوصية", href: routes.privacy },
  { label: "وثيقة الضمان", href: routes.warranty },
];

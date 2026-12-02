import type { FooterColumn, NavLink } from "@/types";

/** Brand & contact details used by Navbar, Footer and detail pages. */
export const site = {
  name: "FixIt Aswan",
  tagline: "مين يصلحها؟",
  region: "أسوان",
  summary:
    "المنصة الرقمية الأولى في محافظة أسوان لربط الأهالي والمنشآت بأفضل الفنيين والورش المعتمدة لصيانة الأجهزة المنزلية والإلكترونيات بأسعار شفافة وضمان معتمد.",
  address: "محافظة أسوان، جمهورية مصر العربية",
  supportPhone: "0890 245 097",
  supportHours: "متاحون يومياً من 9 ص حتى 11 م",
} as const;

/**
 * Primary navigation.
 * NOTE: /about, /track, /contact, /faq, /login and /request are Phase 2–3 routes.
 */
export const mainNav: NavLink[] = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "الخدمات والمنتجات", href: "/services" },
  { label: "تتبع طلبك", href: "/track" },
  { label: "اتصل بنا", href: "/contact" },
  { label: "الأسئلة الشائعة", href: "/faq" },
];

export const ctaLinks = {
  request: "/request",
  login: "/login",
  services: "/services",
  pricing: "/#pricing",
} as const;

export const footerColumns: FooterColumn[] = [
  {
    title: "روابط سريعة",
    links: [
      { label: "الرئيسية", href: "/" },
      { label: "من نحن", href: "/about" },
      { label: "الخدمات والمنتجات", href: "/services" },
      { label: "اتصل بنا", href: "/contact" },
      { label: "الأسئلة الشائعة", href: "/faq" },
    ],
  },
  {
    title: "خدمات العملاء",
    links: [
      { label: "طلباتي السابقة والجارية", href: "/track" },
      { label: "تتبع مراحل الإصلاح", href: "/track" },
      { label: "وثيقة الضمان الذهبي", href: "/warranty" },
      { label: "المساعد الذكي لفحص الأعطال", href: "/ai-assistant" },
      { label: "دليل الأسعار الاسترشادية", href: "/#pricing" },
    ],
  },
  {
    title: "بوابة الفنيين ومناطق الخدمة",
    links: [
      { label: "انضم كفني معتمد", href: "/technicians/join" },
      { label: "تسجيل دخول الفنيين", href: "/technicians/login" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "الشروط والأحكام", href: "/terms" },
  { label: "سياسة الخصوصية", href: "/privacy" },
  { label: "سياسة الضمان المعتمد", href: "/warranty" },
];

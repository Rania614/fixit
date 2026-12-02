import type { CoverageLevel, District } from "@/types";

/** Aswan governorate service areas. Pin coordinates match the stylised SVG map (viewBox 0 0 100 100). */
export const districts: District[] = [
  {
    id: "aswan-city",
    name: "مدينة أسوان",
    areas: "وسط البلد، الكورنيش، السيل، الصداقة",
    coverage: "full",
    icon: "building",
    pin: { x: 49, y: 79 },
    eta: "خلال 30-45 دقيقة",
  },
  {
    id: "kom-ombo",
    name: "كوم أمبو",
    areas: "البلدة، المنشية، القرى المجاورة",
    coverage: "active",
    icon: "landmark",
    pin: { x: 55, y: 49 },
    eta: "خلال 60 دقيقة",
  },
  {
    id: "edfu",
    name: "إدفو",
    areas: "الرديسية، البصيلية، وادي عبادي",
    coverage: "active",
    icon: "mountain",
    pin: { x: 61, y: 22 },
    eta: "خلال 90 دقيقة",
  },
  {
    id: "daraw",
    name: "دراو",
    areas: "بنبان، الشعب، القرى المجاورة",
    coverage: "active",
    icon: "store",
    pin: { x: 63, y: 59 },
    eta: "خدمات مجدولة يومياً",
  },
  {
    id: "nasr-nuba",
    name: "نصر النوبة",
    areas: "بلانة، توشكى، قورتة، عنيبة",
    coverage: "active",
    icon: "ship",
    pin: { x: 33, y: 64 },
    eta: "خدمات مجدولة يومياً",
  },
  {
    id: "sahary",
    name: "صحاري والسد العالي",
    areas: "منطقة السد العالي وقرى وادي الصعايدة",
    coverage: "on-demand",
    icon: "waves",
    pin: { x: 28, y: 90 },
    eta: "حسب الطلب",
  },
];

export const coverageLabels: Record<CoverageLevel, string> = {
  full: "تغطية كاملة",
  active: "تغطية نشطة",
  "on-demand": "حسب الطلب",
};

export const getDistrict = (id: District["id"]) => districts.find((d) => d.id === id);

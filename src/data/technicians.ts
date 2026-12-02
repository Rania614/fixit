import type { Technician } from "@/types";

/** Verified Aswan technicians (mock). Used by the request wizard and order tracking. */
export const technicians: Technician[] = [
  {
    id: "ibrahim-abdelsabour",
    name: "م. إبراهيم عبد الصبور",
    initials: "إع",
    title: "أخصائي تبريد وتكييف معتمد",
    yearsExperience: 12,
    rating: 4.9,
    completedJobs: 318,
    services: ["air-conditioners", "refrigerators"],
    districts: ["aswan-city", "sahary", "nasr-nuba"],
    availableNow: true,
    verified: true,
    photo: { slot: "tech-ibrahim", alt: "صورة الفني إبراهيم عبد الصبور" },
  },
  {
    id: "nasser-abdelmagid",
    name: "م. ناصر عبد المجيد",
    initials: "ن.م",
    title: "فني تكييف وأجهزة منزلية",
    yearsExperience: 9,
    rating: 4.9,
    completedJobs: 140,
    services: ["air-conditioners", "washing-machines", "small-appliances"],
    districts: ["aswan-city", "kom-ombo", "daraw"],
    availableNow: true,
    verified: true,
    photo: { slot: "tech-nasser", alt: "صورة الفني ناصر عبد المجيد" },
  },
  {
    id: "mostafa-hamed",
    name: "م. مصطفى حامد",
    initials: "م.ح",
    title: "أخصائي صيانة الهواتف والإلكترونيات الدقيقة",
    yearsExperience: 7,
    rating: 4.8,
    completedJobs: 265,
    services: ["smartphones", "laptops", "smart-tv"],
    districts: ["aswan-city", "kom-ombo", "edfu"],
    availableNow: true,
    verified: true,
    photo: { slot: "tech-mostafa", alt: "صورة الفني مصطفى حامد" },
  },
  {
    id: "karim-soliman",
    name: "م. كريم سليمان",
    initials: "ك.س",
    title: "فني كهرباء وسباكة منزلية",
    yearsExperience: 11,
    rating: 4.7,
    completedJobs: 410,
    services: ["electrical-plumbing", "small-appliances"],
    districts: ["aswan-city", "sahary", "nasr-nuba", "daraw"],
    availableNow: false,
    verified: true,
    photo: { slot: "tech-karim", alt: "صورة الفني كريم سليمان" },
  },
  {
    id: "ahmed-elnouby",
    name: "م. أحمد النوبي",
    initials: "أ.ن",
    title: "فني ثلاجات وغسالات",
    yearsExperience: 15,
    rating: 4.8,
    completedJobs: 520,
    services: ["refrigerators", "washing-machines"],
    districts: ["edfu", "kom-ombo", "daraw"],
    availableNow: true,
    verified: true,
    photo: { slot: "tech-ahmed", alt: "صورة الفني أحمد النوبي" },
  },
  {
    id: "hany-fathy",
    name: "م. هاني فتحي",
    initials: "ه.ف",
    title: "أخصائي شاشات ولابتوب",
    yearsExperience: 8,
    rating: 4.6,
    completedJobs: 190,
    services: ["smart-tv", "laptops", "smartphones"],
    districts: ["aswan-city", "nasr-nuba"],
    availableNow: false,
    verified: true,
    photo: { slot: "tech-hany", alt: "صورة الفني هاني فتحي" },
  },
];

export const getTechnician = (id: string) => technicians.find((t) => t.id === id);

/**
 * Technicians who can take a job: match the district, then the service if one
 * is chosen. Available-now first, then by rating.
 */
export function matchTechnicians(district: string, serviceSlug?: string, limit = 2): Technician[] {
  return technicians
    .filter((t) => t.districts.includes(district) && (!serviceSlug || t.services.includes(serviceSlug)))
    .sort((a, b) => Number(b.availableNow) - Number(a.availableNow) || b.rating - a.rating)
    .slice(0, limit);
}

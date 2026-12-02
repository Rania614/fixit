/* ==========================================================================
   Shared domain types for FixIt Aswan.
   Data files in `src/data` are typed against these so the UI never has to
   guess shapes. Icons are referenced by key (see `IconName`) to keep data
   plain & serializable (safe to pass from Server → Client components).
   ========================================================================== */

import type { IconName } from "@/components/ui/Icon";

export type { IconName };

/** Visual tone of an icon tile / badge. */
export type Tone = "mint" | "sky" | "navy" | "teal" | "neutral" | "danger";

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/* ---------- Home ---------- */

export interface Stat {
  value: string;
  label: string;
}

/** Home "إيه اللي محتاج يتصلح النهاردة؟" category card. */
export interface HomeCategory {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  tone: Extract<Tone, "mint" | "sky">;
  /** e.g. "تبدأ من" / "كشف من" / "غسيل وصيانة" */
  priceLabel: string;
  priceFrom: number;
  /** Service slug this card links to. */
  serviceSlug: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: IconName;
  footnote: string;
  footnoteIcon: IconName;
  tone: "navy" | "teal";
}

export interface ValueProp {
  title: string;
  description: string;
  icon: IconName;
  tone: Extract<Tone, "mint" | "sky">;
}

/* ---------- Coverage ---------- */

export type CoverageLevel = "full" | "active" | "on-demand";

export interface District {
  id: string;
  name: string;
  areas: string;
  coverage: CoverageLevel;
  icon: IconName;
  /** Pin position on the stylised map, in % of the map box (x from left). */
  pin: { x: number; y: number };
  /** Average technician arrival, shown in the services sidebar. */
  eta: string;
}

/* ---------- Pricing ---------- */

export interface PricingRow {
  id: string;
  device: string;
  icon: IconName;
  estimate: string;
  duration: string;
  warranty: string;
}

/* ---------- Services ---------- */

export type ServiceCategoryId =
  | "phones"
  | "computers"
  | "fridges"
  | "washers"
  | "ac"
  | "tv"
  | "electrical"
  | "small-appliances";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  icon: IconName;
}

/** Badge overlaid on the bottom of a service image. */
export interface ServiceBadge {
  label: string;
  icon: IconName;
  tone: "navy" | "teal";
}

export interface Service {
  slug: string;
  category: ServiceCategoryId;
  /** Short category chip shown on the image (e.g. "هواتف ذكية"). */
  chip: string;
  /** Highlight chip style (e.g. seasonal "طوارئ صيف أسوان"). */
  chipHighlight?: boolean;
  title: string;
  shortTitle: string;
  description: string;
  icon: IconName;
  badge: ServiceBadge;
  commonIssues: string[];
  inspectionFrom: number;
  primaryCta: string;
  secondaryCta: string;
  /** Popularity score used by the "most requested" sort. */
  popularity: number;
  /** Districts where a technician is currently available. */
  availableIn: District["id"][];
  image: ImageSlotData;
}

/** Describes an image placeholder slot that can be filled with a real photo later. */
export interface ImageSlotData {
  /** Stable name for designers/devs to locate the slot (`data-slot`). */
  slot: string;
  alt: string;
  /** Optional real image path, e.g. "/images/services/phones.jpg". */
  src?: string;
}

/* ---------- Service detail ---------- */

export interface SpecItem {
  label: string;
  value: string;
  icon: IconName;
}

export type IssueSeverity = "very-common" | "functional" | "critical" | "panel";

export interface CommonIssue {
  title: string;
  description: string;
  solution: string;
  icon: IconName;
  tag: string;
  severity: IssueSeverity;
}

export interface RepairOption {
  id: string;
  title: string;
  description: string;
  badge: string;
  badgeTone: "mint" | "sky";
  features: string[];
  costNote: string;
}

export interface SafetyTip {
  title: string;
  description: string;
  icon: IconName;
}

export interface PricingFactor {
  title: string;
  description: string;
  footnote: string;
  footnoteIcon: IconName;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  location: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface Guarantee {
  title: string;
  description: string;
  icon: IconName;
}

export interface ServiceDetail {
  slug: Service["slug"];
  breadcrumbLabel: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroTags: string[];
  heroImage: ImageSlotData;
  specs: SpecItem[];
  issues: CommonIssue[];
  options: RepairOption[];
  safetyTitle: string;
  safetySubtitle: string;
  safetyTips: SafetyTip[];
  pricingFactors: PricingFactor[];
  faqTitle: string;
  faqs: Faq[];
  quote: {
    priceFrom: number;
    priceNote: string;
    guarantees: Guarantee[];
    /** Label + options of the first select (brand / type / capacity…). */
    deviceFieldLabel: string;
    deviceOptions: string[];
  };
  testimonial: Testimonial;
}

/* ---------- Order tracking (used in Phase 2 — typed now for data stability) ---------- */

export type OrderStatus =
  | "received"
  | "technician-assigned"
  | "inspection"
  | "repairing"
  | "quality-check"
  | "delivered";

export interface TrackingState {
  status: OrderStatus;
  label: string;
  description: string;
  icon: IconName;
}

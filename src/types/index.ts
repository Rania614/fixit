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
  /** Service the "طلب فحص" button pre-selects in the request wizard. */
  serviceSlug: string;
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

/* ==========================================================================
   Phase 2
   ========================================================================== */

/* ---------- Technicians ---------- */

export interface Technician {
  id: string;
  name: string;
  initials: string;
  /** Short role line, e.g. "أخصائي تبريد وتكييف معتمد". */
  title: string;
  yearsExperience: number;
  rating: number;
  completedJobs: number;
  /** Service slugs this technician covers. */
  services: Service["slug"][];
  districts: District["id"][];
  availableNow: boolean;
  verified: boolean;
  photo: ImageSlotData;
}

/* ---------- Repair request wizard ---------- */

export type ContactMethod = "whatsapp" | "call";
export type VisitType = "home" | "workshop";
export type Urgency = "normal" | "urgent";
export type WizardStepId = 1 | 2 | 3 | 4 | 5;

export interface WizardStep {
  id: WizardStepId;
  title: string;
  subtitle: string;
}

/** Everything the customer enters across the 5 steps. */
export interface RepairRequestData {
  // Step 1 — customer
  isGuest: boolean;
  fullName: string;
  phone: string;
  altPhone: string;
  contactMethod: ContactMethod;
  // Step 2 — device
  serviceSlug: Service["slug"] | "";
  deviceType: string;
  brandModel: string;
  // Step 3 — diagnosis
  symptoms: string[];
  description: string;
  urgency: Urgency;
  attachments: string[];
  // Step 4 — location & schedule
  district: District["id"];
  address: string;
  visitType: VisitType;
  date: string;
  timeSlot: string;
  // Step 5 — review
  acceptTerms: boolean;
}

export type RequestErrors = Partial<Record<keyof RepairRequestData, string>>;

export interface TimeSlot {
  id: string;
  label: string;
  range: string;
  icon: IconName;
}

/** Per-service pricing rule used to build the live estimate. */
export interface EstimateRule {
  /** Minimum expected labour (المصنعية). */
  laborFrom: number;
  /** Upper bound of the pre-inspection estimate. */
  rangeTo: number;
  warrantyDays: number;
}

export interface EstimateLine {
  label: string;
  value: string;
  /** Struck-through original value (e.g. waived inspection fee). */
  original?: string;
  emphasis?: "teal" | "ink";
}

export interface Estimate {
  deviceLabel: string;
  lines: EstimateLine[];
  min: number;
  max: number;
  warrantyDays: number;
}

/* ---------- Order tracking ---------- */

export type DemoOrderState = "new" | "repairing" | "completed";
export type TimelineStatus = "done" | "active" | "pending";

export interface TimelineStep {
  title: string;
  time: string;
  description: string;
  status: TimelineStatus;
}

export interface CostLine {
  label: string;
  amount: number;
}

export interface TrackedOrder {
  id: string;
  phone: string;
  state: DemoOrderState;
  stageNumber: number;
  stageLabel: string;
  lastUpdate: string;
  device: { name: string; issue: string; icon: IconName };
  location: { area: string; address: string; districtId: District["id"] };
  schedule: { value: string; note: string };
  technician: Technician;
  vehicle: { plate: string; model: string };
  eta: string;
  attachments: (ImageSlotData & { caption: string })[];
  reportNumber: string;
  timeline: TimelineStep[];
  costs: CostLine[];
}

/* ---------- Contact ---------- */

export interface ContactChannel {
  label: string;
  icon: IconName;
  tone: "sky" | "mint" | "neutral";
  lines: { text: string; href?: string; ltr?: boolean; emphasis?: boolean }[];
  note?: string;
}

export interface WorkingHours {
  days: string;
  hours: string;
}

export interface VisualFeature {
  title: string;
  image: ImageSlotData;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  district: District["id"];
  subject: string;
  message: string;
}

/* ==========================================================================
   Phase 3
   ========================================================================== */

/* ---------- FAQ ---------- */

export type FaqCategoryId = "general" | "pricing" | "warranty" | "technicians";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  icon: IconName;
}

export interface FaqItem {
  /** Stable slug — also the DOM anchor (/faq#warranty-period). */
  id: string;
  category: FaqCategoryId;
  icon: IconName;
  question: string;
  answer: string;
  /** Optional numbered steps rendered under the answer. */
  steps?: { title: string; text: string }[];
  /** Extra search terms that don't appear in the copy. */
  keywords?: string[];
}

export interface TrustMetric {
  value: string;
  label: string;
}

/* ---------- Auth ---------- */

export type AuthRole = "customer" | "technician";
export type AuthMode = "login" | "register";

export interface AuthRoleContent {
  tabLabel: string;
  portalBadge: string;
  panel: {
    badge: string;
    title: string;
    description: string;
    features: { title: string; description: string; icon: IconName }[];
    review: { quote: string; name: string; location: string; initials: string; rating: number; photo: ImageSlotData };
  };
  submitLabel: { login: string; register: string };
}

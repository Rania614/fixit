import type { Metadata } from "next";
import { Headset, PenLine } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/contact/ContactForm";
import { FieldPresenceMap, PartnerCard, SupportChannelsCard } from "@/components/contact/ContactAside";
import { CommitmentNotice, QuickFaqs, VisualFeatureCards } from "@/components/contact/ContactSections";

export const metadata: Metadata = {
  title: "اتصل بنا — مركز خدمة عملاء أسوان",
  description:
    "تواصل مع FixIt Aswan: الخط الساخن، واتساب الأعطال، مقر كورنيش النيل، ونموذج استفسار أو طلب فني ميداني في كل مراكز أسوان.",
};

/** /contact — support channels, inquiry form, partner card, visual cards and quick FAQs. Fully static. */
export default function ContactPage() {
  return (
    <div className="container-page space-y-14 py-10 sm:py-14">
      {/* ---------- Header ---------- */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <Badge size="md" icon={<Headset aria-hidden="true" className="size-4" />}>
            مركز خدمة عملاء أسوان المباشر
          </Badge>
          <h1 className="mt-5 text-3xl leading-tight font-bold sm:text-[2.5rem]">
            نحن هنا للإصغاء والمساعدة، في قلب أسوان
          </h1>
          <p className="mt-4 text-base leading-8 text-muted">
            سواء كنت صاحب منزل تواجه عطلاً طارئاً في أجهزتك، أو فنياً خبيراً يسعى لتوسيع أعماله عبر منصتنا، فريق FixIt
            Aswan على بعد نقرة واحدة.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-line bg-surface p-3 shadow-card">
          <p className="flex items-center gap-2 rounded-xl bg-canvas-alt px-4 py-2.5 text-sm font-semibold text-ink">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-teal-600" />
            </span>
            الدعم الميداني: متصل الآن
          </p>
          <p className="pe-2 text-xs leading-5 text-muted">
            متوسط وقت الرد
            <span className="block font-bold text-navy-800 tabular-nums">أقل من 15 دقيقة</span>
          </p>
        </div>
      </header>

      {/* ---------- Form (start/right) + channels aside (end/left) ---------- */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
        <div className="min-w-0 space-y-6">
          <section
            aria-labelledby="contact-form-title"
            className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-card"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line bg-canvas-alt px-5 py-5 sm:px-8">
              <div>
                <p className="text-xs font-semibold text-teal-600">نموذج التواصل السريع</p>
                <h2 id="contact-form-title" className="mt-1 text-xl font-bold sm:text-2xl">
                  أرسل استفسارك أو طلبك الميداني
                </h2>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-600">
                <PenLine aria-hidden="true" className="size-5" />
              </span>
            </div>
            <ContactForm />
          </section>
          <CommitmentNotice />
        </div>

        <aside aria-label="قنوات التواصل والشراكة" className="space-y-6">
          <SupportChannelsCard />
          <FieldPresenceMap />
          <PartnerCard />
        </aside>
      </div>

      <VisualFeatureCards />
      <QuickFaqs />
    </div>
  );
}

import { CircleHelp, Clock, PhoneCall } from "lucide-react";
import { contactFaqs, visualFeatures } from "@/data/contact";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "ضمان الالتزام بالمواعيد في أسوان" notice under the form. */
export function CommitmentNotice() {
  return (
    <section
      aria-labelledby="commitment-title"
      className="flex items-start gap-4 rounded-[var(--radius-card)] border border-line bg-canvas-alt p-5 sm:p-6"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-navy-800 shadow-card">
        <Clock aria-hidden="true" className="size-6" />
      </span>
      <div>
        <h2 id="commitment-title" className="text-lg font-bold">
          ضمان الالتزام بالمواعيد في أسوان
        </h2>
        <p className="mt-1 text-sm leading-7 text-muted">
          فريقنا الميداني موزع استراتيجياً بالقرب من محطة أسوان، أطلس، وميدان المحطة لضمان سرعة الوصول إلى كافة أرجاء
          المدينة وضواحيها.
        </p>
      </div>
    </section>
  );
}

/** 3 photo cards with overlaid titles. */
export function VisualFeatureCards() {
  return (
    <section aria-label="خدماتنا الميدانية">
      <ul className="grid gap-5 md:grid-cols-3">
        {visualFeatures.map((f) => (
          <li key={f.title}>
            <ImageSlot
              {...f.image}
              aspect="aspect-[3/2]"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="rounded-[var(--radius-card)] shadow-card"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
              <h3 className="absolute inset-x-5 bottom-5 text-lg leading-snug font-bold text-white sm:text-xl">{f.title}</h3>
            </ImageSlot>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "الأسئلة الشائعة الأكثر تكراراً في أسوان" — 4 numbered cards + call CTA. */
export function QuickFaqs() {
  return (
    <section aria-labelledby="quick-faq-title">
      <SectionHeader
        id="quick-faq-title"
        align="center"
        eyebrow="إجابات فورية وشفافة"
        title="الأسئلة الشائعة الأكثر تكراراً في أسوان"
        description="كل ما تحتاج معرفته عن سياسات التسعير، الضمان المعتمد، ومواعيد وصول الفني لمنزلك."
      />
      <ul className="grid gap-5 md:grid-cols-2">
        {contactFaqs.map((f, i) => (
          <li key={f.question} className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-100 text-sm font-bold text-sky-600 tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="text-base leading-snug font-bold sm:text-lg">{f.question}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{f.answer}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-canvas-alt p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <CircleHelp aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-teal-600" />
          <div>
            <p className="text-lg font-bold text-ink">لديك استفسار فني دقيق لم يُذكر هنا؟</p>
            <p className="text-sm text-muted">تحدث مباشرة مع مستشار الصيانة الفني عبر الهاتف أو قم بزيارة مركزنا بكورنيش النيل.</p>
          </div>
        </div>
        <ButtonLink
          href={`tel:${site.hotlineTel}`}
          className="shrink-0"
          icon={<PhoneCall aria-hidden="true" className="size-4" />}
        >
          اتصل الآن: <span dir="ltr">{site.hotline}</span>
        </ButtonLink>
      </div>
    </section>
  );
}

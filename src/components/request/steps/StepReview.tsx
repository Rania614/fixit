"use client";

import Link from "next/link";
import { PenLine } from "lucide-react";
import { getDistrict } from "@/data/districts";
import { timeSlots } from "@/data/requestWizard";
import { getService } from "@/data/services";
import { routes } from "@/data/site";
import { CheckboxCard } from "@/components/ui/form/Controls";
import type { WizardStepId } from "@/types";
import type { StepProps } from "../types";

const longDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { weekday: "long", day: "numeric", month: "long" });

/** Step 5 — read-only summary grouped by step, each with an edit shortcut, then terms. */
export function StepReview({ data, errors, update, onEdit }: StepProps & { onEdit: (step: WizardStepId) => void }) {
  const service = data.serviceSlug ? getService(data.serviceSlug) : undefined;
  const district = getDistrict(data.district);
  const slot = timeSlots.find((t) => t.id === data.timeSlot);
  const date = data.date ? longDate.format(new Date(`${data.date}T12:00:00`)) : "—";

  const sections: { step: WizardStepId; title: string; rows: [string, string][] }[] = [
    {
      step: 1,
      title: "بيانات العميل",
      rows: [
        ["الاسم", data.fullName],
        ["الموبايل", data.phone],
        ["هاتف بديل", data.altPhone || "—"],
        ["التأكيد عبر", data.contactMethod === "whatsapp" ? "واتساب" : "مكالمة هاتفية"],
      ],
    },
    {
      step: 2,
      title: "الجهاز",
      rows: [
        ["القسم", service?.shortTitle ?? "—"],
        ["النوع / الماركة", data.deviceType || "—"],
        ["الموديل", data.brandModel || "—"],
      ],
    },
    {
      step: 3,
      title: "تشخيص العطل",
      rows: [
        ["الأعراض", data.symptoms.join("، ") || "—"],
        ["الوصف", data.description || "—"],
        ["الاستعجال", data.urgency === "urgent" ? "طارئ" : "عادي"],
        ["المرفقات", data.attachments.length ? `${data.attachments.length} ملف` : "لا يوجد"],
      ],
    },
    {
      step: 4,
      title: "الموقع والموعد",
      rows: [
        ["المنطقة", district?.name ?? "—"],
        ["مكان الفحص", data.visitType === "home" ? "زيارة منزلية" : "تسليم في الورشة"],
        ...(data.visitType === "home" ? ([["العنوان", data.address]] as [string, string][]) : []),
        // \u2066…\u2069 isolates the LTR time range so it isn't reversed inside RTL text.
        ["الموعد", slot ? `${date} — ${slot.label} (\u2066${slot.range}\u2069)` : date],
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((s) => (
          <section key={s.step} aria-labelledby={`review-${s.step}`} className="rounded-2xl border border-line bg-canvas-alt p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 id={`review-${s.step}`} className="text-sm font-bold">
                {s.title}
              </h3>
              <button
                type="button"
                onClick={() => onEdit(s.step)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-teal-700 hover:bg-mint-100"
                aria-label={`تعديل ${s.title}`}
              >
                <PenLine aria-hidden="true" className="size-3.5" />
                تعديل
              </button>
            </div>
            <dl className="space-y-2 text-sm">
              {s.rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium break-words text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <CheckboxCard
        checked={data.acceptTerms}
        onChange={(acceptTerms) => update({ acceptTerms })}
        invalid={Boolean(errors.acceptTerms)}
        title="أوافق على شروط الخدمة وسياسة الخصوصية"
        description={
          <>
            الدفع يتم بعد الفحص والإصلاح وموافقتك على السعر النهائي.{" "}
            <Link href={routes.terms} className="font-semibold text-teal-700 underline underline-offset-2">
              قراءة الشروط
            </Link>
          </>
        }
      />
      {errors.acceptTerms && (
        <p role="alert" className="text-xs font-medium text-danger-600">
          {errors.acceptTerms}
        </p>
      )}
    </div>
  );
}

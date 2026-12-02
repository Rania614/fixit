"use client";

import { useState, type FormEvent } from "react";
import { AtSign, CircleCheckBig, Loader2, PenLine, Send, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { contactServiceOptions } from "@/data/contact";
import { districts } from "@/data/districts";
import { normalizeDigits, validateEmail, validateMobile, validateName, validateRequired } from "@/lib/validation";
import type { ContactFormData } from "@/types";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/form/Field";
import { SelectInput, TextArea, TextInput } from "@/components/ui/form/Controls";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";

type Errors = Partial<Record<keyof ContactFormData, string>>;

const empty: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  district: "aswan-city",
  subject: "",
  message: "",
};

/** Accepts "1012345678" (after the +20 chip) or "01012345678". */
const toLocalMobile = (v: string) => {
  const d = normalizeDigits(v).replace(/^\+?20/, "");
  return d.length === 10 && d.startsWith("1") ? `0${d}` : d;
};

function validate(d: ContactFormData): Errors {
  const e: Errors = {
    fullName: validateName(d.fullName),
    email: validateEmail(d.email),
    phone: validateMobile(toLocalMobile(d.phone)),
    service: d.service ? undefined : "اختر نوع الجهاز أو الخدمة",
    subject: validateRequired(d.subject, "اكتب موضوع الاستفسار", 4),
    message: validateRequired(d.message, "اكتب تفاصيل الرسالة (15 حرفاً على الأقل)", 15),
  };
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v)) as Errors;
}

/** "أرسل استفسارك أو طلبك الميداني" — validated inquiry form with mock submission. */
export function ContactForm() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  const set = <K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      // Focus the first invalid control after React paints the error state.
      const form = e.currentTarget;
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setStatus("sending");
    // Phase 2 mock — replace with a Server Action / API route in Phase 3.
    setTimeout(() => {
      setReference(`INQ-${Math.floor(10000 + Math.random() * 90000)}`);
      setStatus("sent");
    }, 900);
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center px-4 py-14 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-mint-300 text-teal-700">
          <CircleCheckBig aria-hidden="true" className="size-8" />
        </span>
        <h3 className="mt-5 text-xl font-bold">تم استلام رسالتك بنجاح</h3>
        <p className="mt-2 max-w-sm text-sm leading-7 text-muted">
          سيتواصل معك فريق دعم أسوان خلال 15 دقيقة على الرقم {toLocalMobile(data.phone)}.
        </p>
        <p className="mt-4 rounded-xl bg-canvas-alt px-5 py-2 text-sm">
          رقم المرجع: <span dir="ltr" className="font-bold text-navy-800 tabular-nums">{reference}</span>
        </p>
        <Button
          variant="subtle"
          className="mt-6"
          onClick={() => {
            setData(empty);
            setStatus("idle");
          }}
        >
          إرسال رسالة أخرى
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="contact-form-title" className="space-y-5 p-5 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="الاسم بالكامل" required error={errors.fullName}>
          {(a11y) => (
            <TextInput
              {...a11y}
              value={data.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              placeholder="مثال: محمود عبد الرازق الأسواني"
              autoComplete="name"
              icon={<UserRound />}
            />
          )}
        </Field>
        <Field label="البريد الإلكتروني" aside={<span className="text-muted">(اختياري)</span>} error={errors.email}>
          {(a11y) => (
            <TextInput
              {...a11y}
              type="email"
              dir="ltr"
              className="text-end"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
              icon={<AtSign />}
            />
          )}
        </Field>
        <Field
          label="رقم الهاتف المحمول (مصر)"
          required
          error={errors.phone}
          hint="يقبل أرقام شبكات: فودافون، أورنج، اتصالات، وي"
        >
          {(a11y) => (
            <TextInput
              {...a11y}
              dir="ltr"
              inputMode="tel"
              autoComplete="tel-national"
              prefix="EG +20"
              className="text-end tabular-nums"
              value={data.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="1012345678"
            />
          )}
        </Field>
        <Field label="نوع الجهاز أو الخدمة المطلوبة" required error={errors.service}>
          {(a11y) => (
            <SelectInput
              {...a11y}
              value={data.service}
              onChange={(e) => set("service", e.target.value)}
              placeholder="اختر قطاع الجهاز أو العطل"
              icon={<Wrench />}
              options={contactServiceOptions.map((o) => ({ value: o, label: o }))}
            />
          )}
        </Field>
      </div>

      <div>
        <p id="contact-district" className="mb-2 text-sm font-semibold text-ink">
          المركز أو الحي داخل أسوان
        </p>
        <ChoiceGroup
          label="المركز أو الحي داخل أسوان"
          labelledBy="contact-district"
          value={data.district}
          onChange={(v) => set("district", v)}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          choices={districts.map((d) => ({ value: d.id, label: d.name.replace(" والسد العالي", "") }))}
        />
      </div>

      <Field label="موضوع الاستفسار" required error={errors.subject}>
        {(a11y) => (
          <TextInput
            {...a11y}
            value={data.subject}
            onChange={(e) => set("subject", e.target.value)}
            placeholder="مثال: صوت غريب في موتور التكييف مع عدم التبريد"
            icon={<PenLine />}
          />
        )}
      </Field>

      <Field
        label="تفاصيل الرسالة أو شرح العطل"
        required
        aside={<span className="text-muted">وضح الطراز أو العنوان التقريبي إن أمكن</span>}
        error={errors.message}
      >
        {(a11y) => (
          <TextArea
            {...a11y}
            value={data.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="اكتب هنا تفاصيل العطل، عمر الجهاز، الأوقات المناسبة لزيارة الفني، وأي تفاصيل دقيقة أخرى..."
          />
        )}
      </Field>

      <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-teal-600" />
          بياناتك محمية ولن تُشارك إلا مع الفني المعين للطلب.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          icon={
            status === "sending" ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            )
          }
        >
          {status === "sending" ? "جاري الإرسال..." : "إرسال الرسالة الآن"}
        </Button>
      </div>
    </form>
  );
}

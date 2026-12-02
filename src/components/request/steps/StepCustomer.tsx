"use client";

import { Lock, MessageSquareText, Phone, PhoneCall, UserRound } from "lucide-react";
import Link from "next/link";
import { routes } from "@/data/site";
import { Field } from "@/components/ui/form/Field";
import { CheckboxCard, TextInput } from "@/components/ui/form/Controls";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import type { ContactMethod } from "@/types";
import type { StepProps } from "../types";

/** Step 1 — customer data, guest toggle, preferred contact method. */
export function StepCustomer({ data, errors, update }: StepProps) {
  return (
    <div className="space-y-6">
      <CheckboxCard
        checked={data.isGuest}
        onChange={(isGuest) => update({ isGuest })}
        title={'إكمال الحجز كـ "عميل زائر" سريع'}
        description="لا يتطلب إنشاء حساب أو كلمة سر مسبقة، فقط اسمك وهاتفك للتأكيد"
        aside={
          <span className="inline-flex items-center gap-1.5">
            <Lock aria-hidden="true" className="size-3.5" />
            حجز بدون تعقيد
          </span>
        }
      />

      {!data.isGuest && (
        <p className="rounded-xl bg-sky-50 px-4 py-3 text-sm text-sky-600">
          لديك حساب بالفعل؟{" "}
          <Link href={routes.login} className="font-semibold underline underline-offset-4">
            سجّل الدخول
          </Link>{" "}
          لحفظ الطلب في لوحة التحكم، أو أكمل بياناتك وسننشئ لك حساباً تلقائياً بعد التأكيد.
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="الاسم الكامل" required aside="ثلاثي أو ثنائي" error={errors.fullName}>
          {(a11y) => (
            <TextInput
              {...a11y}
              value={data.fullName}
              onChange={(e) => update({ fullName: e.target.value })}
              placeholder="مثال: أحمد عبد الرحيم المنشاوي"
              autoComplete="name"
              icon={<UserRound />}
            />
          )}
        </Field>

        <Field label="رقم الهاتف المحمول (مصر)" required aside="يفضل رقم الواتساب" error={errors.phone}>
          {(a11y) => (
            <TextInput
              {...a11y}
              value={data.phone}
              onChange={(e) => update({ phone: e.target.value })}
              placeholder="01124567890"
              inputMode="tel"
              autoComplete="tel-national"
              dir="ltr"
              className="text-end tabular-nums"
              icon={<Phone />}
            />
          )}
        </Field>

        <Field label="رقم هاتف بديل أو أرضي (اختياري)" aside="لحالات الطوارئ" error={errors.altPhone}>
          {(a11y) => (
            <TextInput
              {...a11y}
              value={data.altPhone}
              onChange={(e) => update({ altPhone: e.target.value })}
              placeholder="097-XXXXXXX أو محمول آخر"
              inputMode="tel"
              dir="ltr"
              className="text-end tabular-nums"
              icon={<PhoneCall />}
            />
          )}
        </Field>

        <div>
          <p id="contact-method-label" className="mb-2 text-sm font-semibold text-ink">
            طريقة التواصل والتأكيد المفضلة
          </p>
          <ChoiceGroup<ContactMethod>
            label="طريقة التواصل والتأكيد المفضلة"
            labelledBy="contact-method-label"
            value={data.contactMethod}
            onChange={(contactMethod) => update({ contactMethod })}
            className="grid grid-cols-2"
            choices={[
              { value: "whatsapp", label: "واتساب فوري", icon: <MessageSquareText /> },
              { value: "call", label: "مكالمة هاتفية", icon: <PhoneCall /> },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

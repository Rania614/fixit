"use client";

import { useState } from "react";
import { House, MapPin, Store } from "lucide-react";
import { districts } from "@/data/districts";
import { timeSlots } from "@/data/requestWizard";
import { Field } from "@/components/ui/form/Field";
import { TextArea } from "@/components/ui/form/Controls";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { Icon } from "@/components/ui/Icon";
import type { VisitType } from "@/types";
import type { StepProps } from "../types";

const weekday = new Intl.DateTimeFormat("ar-EG", { weekday: "long" });
const dayMonth = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long" });

/** Next `count` days as ISO date strings (today first). Computed client-side on mount. */
function upcomingDays(count = 6) {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      value: iso,
      label: i === 0 ? "اليوم" : i === 1 ? "غداً" : weekday.format(d),
      description: dayMonth.format(d),
    };
  });
}

/** Step 4 — district, visit type, address, day and time window. */
export function StepSchedule({ data, errors, update }: StepProps) {
  // Lazy init: dates are computed once, in the browser (this step never prerenders).
  const [days] = useState(upcomingDays);

  return (
    <div className="space-y-6">
      <div>
        <p id="district-label" className="mb-2 text-sm font-semibold text-ink">
          المركز أو الحي داخل أسوان
        </p>
        <ChoiceGroup
          label="المركز أو الحي"
          labelledBy="district-label"
          value={data.district}
          onChange={(district) => update({ district })}
          choices={districts.map((d) => ({ value: d.id, label: d.name, icon: <MapPin /> }))}
        />
      </div>

      <div>
        <p id="visit-label" className="mb-2 text-sm font-semibold text-ink">
          مكان الفحص
        </p>
        <ChoiceGroup<VisitType>
          label="مكان الفحص"
          labelledBy="visit-label"
          variant="tile"
          columns="sm:grid-cols-2"
          value={data.visitType}
          onChange={(visitType) => update({ visitType })}
          choices={[
            {
              value: "home",
              label: <span className="font-semibold">زيارة منزلية</span>,
              icon: <House />,
              description: "يحضر الفني بكامل معداته لعنوانك",
            },
            {
              value: "workshop",
              label: <span className="font-semibold">تسليم في أقرب ورشة معتمدة</span>,
              icon: <Store />,
              description: "بدون رسوم انتقال — مناسب للأجهزة الصغيرة",
            },
          ]}
        />
      </div>

      {data.visitType === "home" && (
        <Field label="العنوان التفصيلي" required aside="الشارع، العمارة، الدور، علامة مميزة" error={errors.address}>
          {(a11y) => (
            <TextArea
              {...a11y}
              rows={2}
              className="min-h-20"
              value={data.address}
              onChange={(e) => update({ address: e.target.value })}
              placeholder="مثال: حي العقاد، عمارة الأطباء، شقة 402، بجوار الاستاد"
              autoComplete="street-address"
            />
          )}
        </Field>
      )}

      <div>
        <p id="date-label" className="mb-2 text-sm font-semibold text-ink">
          يوم الزيارة <span aria-hidden="true" className="text-danger-600">*</span>
        </p>
        <ChoiceGroup
          label="يوم الزيارة"
          labelledBy="date-label"
          variant="tile"
          columns="grid-cols-3 lg:grid-cols-6"
          invalid={Boolean(errors.date)}
          value={data.date}
          onChange={(date) => update({ date })}
          choices={days}
          className="[&_button]:min-h-16 [&_button]:justify-center [&_button]:text-center"
        />
        {errors.date && (
          <p role="alert" className="mt-2 text-xs font-medium text-danger-600">
            {errors.date}
          </p>
        )}
      </div>

      <div>
        <p id="slot-label" className="mb-2 text-sm font-semibold text-ink">
          الفترة المناسبة <span aria-hidden="true" className="text-danger-600">*</span>
        </p>
        <ChoiceGroup
          label="الفترة المناسبة"
          labelledBy="slot-label"
          variant="tile"
          columns="grid-cols-2 lg:grid-cols-4"
          invalid={Boolean(errors.timeSlot)}
          value={data.timeSlot}
          onChange={(timeSlot) => update({ timeSlot })}
          choices={timeSlots.map((t) => ({
            value: t.id,
            label: <span className="font-semibold">{t.label}</span>,
            icon: <Icon name={t.icon} />,
            description: (
              <span dir="ltr" className="tabular-nums">
                {t.range}
              </span>
            ),
          }))}
        />
        {errors.timeSlot && (
          <p role="alert" className="mt-2 text-xs font-medium text-danger-600">
            {errors.timeSlot}
          </p>
        )}
      </div>
    </div>
  );
}

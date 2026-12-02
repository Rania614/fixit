"use client";

import { services } from "@/data/services";
import { getServiceDetail } from "@/data/serviceDetails";
import { formatEGP } from "@/lib/utils";
import { Field } from "@/components/ui/form/Field";
import { SelectInput, TextInput } from "@/components/ui/form/Controls";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { Icon } from "@/components/ui/Icon";
import type { StepProps } from "../types";

/** Step 2 — service/department tiles + device type & model. */
export function StepDevice({ data, errors, update }: StepProps) {
  const detail = data.serviceSlug ? getServiceDetail(data.serviceSlug) : undefined;

  return (
    <div className="space-y-6">
      <div>
        <p id="service-label" className="mb-2 text-sm font-semibold text-ink">
          قسم الجهاز
          <span aria-hidden="true" className="ms-1 text-danger-600">
            *
          </span>
        </p>
        <ChoiceGroup
          label="قسم الجهاز"
          labelledBy="service-label"
          variant="tile"
          columns="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
          invalid={Boolean(errors.serviceSlug)}
          value={data.serviceSlug}
          // Changing department resets the dependent device type & symptoms.
          onChange={(serviceSlug) =>
            serviceSlug !== data.serviceSlug && update({ serviceSlug, deviceType: "", symptoms: [] })
          }
          choices={services.map((s) => ({
            value: s.slug,
            label: <span className="font-semibold">{s.shortTitle}</span>,
            icon: (
              <span className="grid size-9 place-items-center rounded-lg bg-surface text-teal-700 shadow-card">
                <Icon name={s.icon} />
              </span>
            ),
            description: <span className="tabular-nums">كشف من {formatEGP(s.inspectionFrom)}</span>,
          }))}
        />
        {errors.serviceSlug && (
          <p role="alert" className="mt-2 text-xs font-medium text-danger-600">
            {errors.serviceSlug}
          </p>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label={detail?.quote.deviceFieldLabel ?? "نوع الجهاز"} required error={errors.deviceType}>
          {(a11y) => (
            <SelectInput
              {...a11y}
              disabled={!detail}
              value={data.deviceType}
              onChange={(e) => update({ deviceType: e.target.value })}
              placeholder={detail ? "اختر من القائمة" : "اختر قسم الجهاز أولاً"}
              options={(detail?.quote.deviceOptions ?? []).map((o) => ({ value: o, label: o }))}
            />
          )}
        </Field>

        <Field label="الموديل أو سنة الشراء" aside="اختياري" hint="مثال: Samsung A54 — أو تكييف شارب 2022">
          {(a11y) => (
            <TextInput
              {...a11y}
              value={data.brandModel}
              onChange={(e) => update({ brandModel: e.target.value })}
              placeholder="اكتب الموديل إن وُجد"
            />
          )}
        </Field>
      </div>
    </div>
  );
}

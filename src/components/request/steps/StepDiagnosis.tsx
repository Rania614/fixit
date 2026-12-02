"use client";

import { useRef } from "react";
import { Bot, ImagePlus, Paperclip, Siren, X } from "lucide-react";
import { getServiceDetail } from "@/data/serviceDetails";
import { genericSymptoms, MAX_ATTACHMENTS } from "@/data/requestWizard";
import { Field } from "@/components/ui/form/Field";
import { TextArea } from "@/components/ui/form/Controls";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import type { Urgency } from "@/types";
import type { StepProps } from "../types";

/**
 * Step 3 — symptoms, smart pre-diagnosis hint, free description, urgency and
 * photos. Attachments are kept as file names in Phase 1–2 (upload API is Phase 3).
 */
export function StepDiagnosis({ data, errors, update }: StepProps) {
  const detail = data.serviceSlug ? getServiceDetail(data.serviceSlug) : undefined;
  const issues = detail?.issues ?? [];
  const symptomChoices = issues.length ? issues.map((i) => i.title) : genericSymptoms;
  const matched = issues.filter((i) => data.symptoms.includes(i.title));
  const fileRef = useRef<HTMLInputElement>(null);

  const toggleSymptom = (s: string) =>
    update({
      symptoms: data.symptoms.includes(s) ? data.symptoms.filter((x) => x !== s) : [...data.symptoms, s],
    });

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const names = Array.from(files).map((f) => f.name);
    update({ attachments: [...data.attachments, ...names].slice(0, MAX_ATTACHMENTS) });
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      <div>
        <p id="symptoms-label" className="mb-2 text-sm font-semibold text-ink">
          ما الأعراض التي تلاحظها؟ <span className="font-normal text-muted">(يمكن اختيار أكثر من عَرَض)</span>
        </p>
        <ChoiceGroup
          label="الأعراض"
          labelledBy="symptoms-label"
          multiple
          invalid={Boolean(errors.symptoms)}
          value={data.symptoms}
          onChange={toggleSymptom}
          choices={symptomChoices.map((s) => ({ value: s, label: s }))}
        />
        {errors.symptoms && (
          <p role="alert" className="mt-2 text-xs font-medium text-danger-600">
            {errors.symptoms}
          </p>
        )}
      </div>

      {/* Smart pre-diagnosis (rule-based in Phase 2 — AI endpoint comes later) */}
      <section
        aria-live="polite"
        className="rounded-2xl border border-line bg-gradient-to-l from-mint-50 to-sky-50 p-4 sm:p-5"
      >
        <p className="flex items-center gap-2 text-sm font-bold text-ink">
          <span className="grid size-8 place-items-center rounded-lg bg-navy-800 text-mint-300">
            <Bot aria-hidden="true" className="size-4" />
          </span>
          تشخيص مبدئي من مساعد FixIt الذكي
        </p>
        {matched.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {matched.map((m) => (
              <li key={m.title} className="rounded-xl bg-surface px-3 py-2.5 text-sm shadow-card">
                <span className="font-semibold text-ink">{m.title}:</span>{" "}
                <span className="text-muted">الإجراء المتوقع — {m.solution}.</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-xs leading-6 text-muted">
            اختر الأعراض أعلاه ليقترح لك المساعد السبب الأرجح والإجراء المتوقع قبل وصول الفني.
          </p>
        )}
      </section>

      <Field
        label="اشرح المشكلة بكلماتك"
        aside="متى بدأت؟ هل حدث تذبذب كهرباء؟"
        hint="كلما كان الوصف أدق، كان عرض السعر أدق."
      >
        {(a11y) => (
          <TextArea
            {...a11y}
            value={data.description}
            onChange={(e) => update({ description: e.target.value })}
            placeholder="مثال: التكييف يعمل لكن الهواء غير بارد منذ يومين، مع صوت طقطقة من الوحدة الخارجية..."
          />
        )}
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p id="urgency-label" className="mb-2 text-sm font-semibold text-ink">
            درجة الاستعجال
          </p>
          <ChoiceGroup<Urgency>
            label="درجة الاستعجال"
            labelledBy="urgency-label"
            value={data.urgency}
            onChange={(urgency) => update({ urgency })}
            className="grid grid-cols-2"
            choices={[
              { value: "normal", label: "عادي (خلال 24 ساعة)" },
              { value: "urgent", label: "طارئ", icon: <Siren /> },
            ]}
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-ink">
            صور أو فيديو للعطل <span className="font-normal text-muted">(اختياري — حتى {MAX_ATTACHMENTS})</span>
          </p>
          <label
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line-strong bg-surface text-sm font-medium text-navy-800 transition-colors hover:border-teal-600 hover:bg-mint-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal-600 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
          >
            <ImagePlus aria-hidden="true" className="size-4" />
            إرفاق صور العطل
            <input
              ref={fileRef}
              type="file"
              accept="image/*,video/*"
              multiple
              className="sr-only"
              disabled={data.attachments.length >= MAX_ATTACHMENTS}
              onChange={(e) => addFiles(e.target.files)}
            />
          </label>
        </div>
      </div>

      {data.attachments.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="الملفات المرفقة">
          {data.attachments.map((name, i) => (
            <li
              key={`${name}-${i}`}
              className="inline-flex max-w-full items-center gap-2 rounded-lg bg-subtle py-1.5 ps-3 pe-1.5 text-xs text-body"
            >
              <Paperclip aria-hidden="true" className="size-3.5 shrink-0" />
              <span dir="ltr" className="truncate">
                {name}
              </span>
              <button
                type="button"
                onClick={() => update({ attachments: data.attachments.filter((_, j) => j !== i) })}
                aria-label={`إزالة ${name}`}
                className="grid size-6 place-items-center rounded-md hover:bg-line"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

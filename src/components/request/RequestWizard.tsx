"use client";

import { useEffect, useMemo, useReducer, useRef } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, UserRound } from "lucide-react";
import { emptyRequest, wizardSteps } from "@/data/requestWizard";
import { getService } from "@/data/services";
import { buildEstimate, generateOrderId } from "@/lib/estimate";
import { saveRecentOrder } from "@/lib/recentOrder";
import { validateStep } from "@/lib/requestValidation";
import { normalizeDigits } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { RepairRequestData, RequestErrors, WizardStepId } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Stepper } from "@/components/ui/Stepper";
import { EstimateSummary, SupportBox } from "./EstimateSidebar";
import { RequestSuccess } from "./RequestSuccess";
import { StepCustomer } from "./steps/StepCustomer";
import { StepDevice } from "./steps/StepDevice";
import { StepDiagnosis } from "./steps/StepDiagnosis";
import { StepSchedule } from "./steps/StepSchedule";
import { StepReview } from "./steps/StepReview";

/* ---------- Copy per step ---------- */

const stepMeta: Record<WizardStepId, { icon: IconName; title: string; description: string; next: string }> = {
  1: {
    icon: "user-check",
    title: "بيانات العميل ومعلومات الاتصال",
    description: "سوف نتواصل معك هاتفياً أو عبر واتساب فوراً لتأكيد إرسال الفني الأقرب لعنوانك.",
    next: "المتابعة لاختيار الجهاز",
  },
  2: {
    icon: "wrench",
    title: "نوع الجهاز والقسم",
    description: "اختر قسم الجهاز ونوعه ليتم توجيه طلبك للفني المتخصص في هذا الصنف.",
    next: "المتابعة لتشخيص العطل",
  },
  3: {
    icon: "bot",
    title: "تشخيص العطل",
    description: "صف الأعراض أو أرفق صوراً ليجهز الفني القطع المناسبة قبل الزيارة.",
    next: "المتابعة للموقع والموعد",
  },
  4: {
    icon: "map-pin",
    title: "الموقع والموعد",
    description: "حدد منطقتك داخل محافظة أسوان والوقت المناسب لزيارة الفني.",
    next: "مراجعة الطلب",
  },
  5: {
    icon: "clipboard-check",
    title: "المراجعة والاعتماد",
    description: "راجع بيانات الطلب قبل تأكيد حجز الفحص — يمكنك تعديل أي قسم.",
    next: "تأكيد حجز الفحص",
  },
};

/* ---------- State (reducer keeps transitions explicit & testable) ---------- */

interface State {
  step: WizardStepId;
  maxReached: WizardStepId;
  data: RepairRequestData;
  errors: RequestErrors;
  submitted: { orderId: string } | null;
}

type Action =
  | { type: "update"; patch: Partial<RepairRequestData> }
  | { type: "next" }
  | { type: "back" }
  | { type: "goto"; step: WizardStepId }
  | { type: "submitted"; orderId: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "update": {
      // Clear errors for fields the user just edited.
      const errors = { ...state.errors };
      for (const key of Object.keys(action.patch)) delete errors[key as keyof RepairRequestData];
      return { ...state, data: { ...state.data, ...action.patch }, errors };
    }
    case "next": {
      const errors = validateStep(state.step, state.data);
      if (Object.keys(errors).length) return { ...state, errors };
      const step = Math.min(state.step + 1, 5) as WizardStepId;
      return { ...state, step, errors: {}, maxReached: Math.max(state.maxReached, step) as WizardStepId };
    }
    case "back":
      return { ...state, step: Math.max(state.step - 1, 1) as WizardStepId, errors: {} };
    case "goto":
      return action.step <= state.maxReached ? { ...state, step: action.step, errors: {} } : state;
    case "submitted":
      return { ...state, submitted: { orderId: action.orderId } };
  }
}

export interface WizardInitialValues {
  serviceSlug?: string;
  deviceType?: string;
  district?: string;
}

/**
 * Container: owns wizard state, validation, navigation, focus management and
 * submission. Steps and sidebar are presentational.
 */
export function RequestWizard({ initial }: { initial?: WizardInitialValues }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    step: 1 as WizardStepId,
    maxReached: 1 as WizardStepId,
    errors: {},
    submitted: null,
    data: {
      ...emptyRequest,
      serviceSlug: initial?.serviceSlug && getService(initial.serviceSlug) ? initial.serviceSlug : "",
      deviceType: initial?.deviceType ?? "",
      district: initial?.district ?? emptyRequest.district,
    },
  }));
  const { step, data, errors, submitted } = state;
  const estimate = useMemo(() => buildEstimate(data), [data]);
  const cardRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const update = (patch: Partial<RepairRequestData>) => dispatch({ type: "update", patch });

  // Move focus to the step heading on every step change (not on first paint).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const heading = cardRef.current?.querySelector<HTMLElement>("[data-step-heading]");
    heading?.focus({ preventScroll: true });
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, submitted]);

  // After a failed "next", focus the first invalid control.
  useEffect(() => {
    if (!Object.keys(errors).length) return;
    cardRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const onPrimary = () => {
    if (step < 5) return dispatch({ type: "next" });
    const stepErrors = validateStep(5, data);
    if (Object.keys(stepErrors).length) return dispatch({ type: "next" }); // surfaces errors
    // Phase 2: mock submission. Phase 3 replaces this with the orders API.
    const orderId = generateOrderId();
    const service = getService(data.serviceSlug);
    saveRecentOrder({
      id: orderId,
      phone: normalizeDigits(data.phone),
      deviceLabel: [service?.shortTitle, data.deviceType, data.brandModel].filter(Boolean).join(" — "),
      issue: data.symptoms.join(" + ") || data.description.slice(0, 60),
      districtId: data.district,
      address: data.address,
    });
    dispatch({ type: "submitted", orderId });
  };

  const meta = stepMeta[step];

  return (
    <>
      {/* ---------- Header + stepper ---------- */}
      <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="flex flex-wrap items-center gap-3 text-2xl font-bold sm:text-[1.75rem]">
              حجز زيارة صيانة منزلية فورية
              <Badge>حجز سريع</Badge>
            </h1>
            <p className="mt-2 text-sm text-muted">خطوات بسيطة وشفافة لربطك بأفضل مراكز الصيانة المعتمدة بمحافظة أسوان</p>
          </div>
          <p
            className={cn(
              "inline-flex shrink-0 items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-medium",
              data.isGuest ? "bg-subtle text-body" : "bg-sky-100 text-sky-600",
            )}
          >
            <UserRound aria-hidden="true" className="size-4" />
            {data.isGuest ? "طلب مباشر كزائر بدون كلمة مرور" : "طلب مرتبط بحساب عميل"}
          </p>
        </div>
        <Stepper
          steps={wizardSteps}
          current={submitted ? 6 : step}
          maxReached={submitted ? 0 : state.maxReached}
          onStepClick={(id) => dispatch({ type: "goto", step: id as WizardStepId })}
        />
      </section>

      {/* ---------- Body ---------- */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
        <div
          ref={cardRef}
          className="scroll-mt-28 self-start rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-8"
        >
          {submitted ? (
            <RequestSuccess orderId={submitted.orderId} phone={normalizeDigits(data.phone)} contactMethod={data.contactMethod} />
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                onPrimary();
              }}
              aria-labelledby="step-title"
            >
              <div className="mb-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-teal-600 tabular-nums">
                    <Icon name={meta.icon} className="size-4" />
                    الخطوة {step} من {wizardSteps.length}
                  </p>
                  <h2
                    id="step-title"
                    tabIndex={-1}
                    data-step-heading
                    className="mt-2 text-xl font-bold outline-none sm:text-2xl"
                  >
                    {meta.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-muted">{meta.description}</p>
                </div>
                {step === 1 && (
                  <Badge tone="mint" size="md" className="self-start bg-mint-300 text-navy-900">
                    معتمد أمنياً 100%
                  </Badge>
                )}
              </div>

              {step === 1 && <StepCustomer data={data} errors={errors} update={update} />}
              {step === 2 && <StepDevice data={data} errors={errors} update={update} />}
              {step === 3 && <StepDiagnosis data={data} errors={errors} update={update} />}
              {step === 4 && <StepSchedule data={data} errors={errors} update={update} />}
              {step === 5 && (
                <StepReview
                  data={data}
                  errors={errors}
                  update={update}
                  onEdit={(s) => dispatch({ type: "goto", step: s })}
                />
              )}

              {/* Navigation */}
              <div className="mt-8 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-xs text-muted">
                  <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-teal-600" />
                  خصوصية بياناتك مشفرة ولا يتم مشاركتها إلا مع الفني المعين للطلب.
                </p>
                <div className="flex gap-3">
                  {step > 1 && (
                    <Button
                      variant="subtle"
                      size="lg"
                      onClick={() => dispatch({ type: "back" })}
                      icon={<ArrowRight aria-hidden="true" className="size-4" />}
                    >
                      السابق
                    </Button>
                  )}
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 sm:min-w-56 sm:flex-none"
                    trailingIcon={<ArrowLeft aria-hidden="true" className="size-4" />}
                  >
                    {meta.next}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>

        <aside aria-label="ملخص الطلب والمساعدة" className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <EstimateSummary estimate={estimate} data={data} />
          <SupportBox />
        </aside>
      </div>
    </>
  );
}

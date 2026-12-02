"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CircleCheckBig,
  Eye,
  EyeOff,
  Gauge,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from "lucide-react";
import { authRoles } from "@/data/auth";
import { districts } from "@/data/districts";
import { services } from "@/data/services";
import { routes } from "@/data/site";
import { normalizeDigits, validateEmail, validateMobile, validateName } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { AuthMode, AuthRole } from "@/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field } from "@/components/ui/form/Field";
import { SelectInput, TextInput } from "@/components/ui/form/Controls";

interface FormState {
  fullName: string;
  identifier: string;
  password: string;
  remember: boolean;
  acceptTerms: boolean;
  specialty: string;
  district: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  fullName: "",
  identifier: "",
  password: "",
  remember: true,
  acceptTerms: false,
  specialty: "",
  district: "",
};

/** Phone ("010…", "10…", "+2010…") or e-mail → normalised value + kind. */
function parseIdentifier(raw: string): { kind: "email" | "phone"; value: string } {
  if (raw.includes("@")) return { kind: "email", value: raw.trim().toLowerCase() };
  const d = normalizeDigits(raw).replace(/^\+?20/, "");
  return { kind: "phone", value: d.length === 10 && d.startsWith("1") ? `0${d}` : d };
}

function validateIdentifier(raw: string): string | undefined {
  if (!raw.trim()) return "أدخل رقم الهاتف أو البريد الإلكتروني";
  const id = parseIdentifier(raw);
  return id.kind === "email" ? validateEmail(id.value) : validateMobile(id.value);
}

function validate(form: FormState, role: AuthRole, mode: AuthMode): Errors {
  const e: Errors = { identifier: validateIdentifier(form.identifier) };
  if (!form.password) e.password = "أدخل كلمة المرور";
  if (mode === "register") {
    e.fullName = validateName(form.fullName);
    if (form.password && form.password.length < 8) e.password = "كلمة المرور 8 أحرف على الأقل";
    if (!form.acceptTerms) e.acceptTerms = "يجب الموافقة على الشروط وسياسة الخصوصية";
    if (role === "technician") {
      if (!form.specialty) e.specialty = "اختر تخصصك الرئيسي";
      if (!form.district) e.district = "اختر منطقة ورشتك";
    }
  }
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v)) as Errors;
}

interface LoginFormProps {
  role: AuthRole;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
}

/**
 * Login / register form. Authentication is simulated (demo environment):
 * any valid input succeeds after a short delay. Phase 4 swaps `fakeRequest`
 * for the real auth provider / Server Action.
 */
export function LoginForm({ role, mode, onModeChange }: LoginFormProps) {
  const content = authRoles[role];
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const [signedInVia, setSignedInVia] = useState<string>("");

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const fakeRequest = (via: string) => {
    setStatus("loading");
    setNotice(null);
    setTimeout(() => {
      setSignedInVia(via);
      setStatus("success");
    }, 900);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form, role, mode);
    setErrors(found);
    if (Object.keys(found).length) {
      const formEl = e.currentTarget;
      requestAnimationFrame(() => formEl.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    fakeRequest(parseIdentifier(form.identifier).kind === "email" ? "البريد الإلكتروني" : "رقم الهاتف");
  };

  const onForgot = () => {
    const err = validateIdentifier(form.identifier);
    if (err) {
      setErrors((prev) => ({ ...prev, identifier: "أدخل رقم هاتفك أو بريدك أولاً لإرسال رمز الاستعادة" }));
      return;
    }
    const id = parseIdentifier(form.identifier);
    setNotice(
      id.kind === "phone"
        ? `تم إرسال رمز استعادة مكوّن من 6 أرقام عبر SMS إلى ${id.value}.`
        : `تم إرسال رابط استعادة كلمة المرور إلى ${id.value}.`,
    );
  };

  /* ---------- Success ---------- */
  if (status === "success") {
    const isTech = role === "technician";
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-mint-300 text-teal-700">
          <CircleCheckBig aria-hidden="true" className="size-8" />
        </span>
        <h2 className="mt-5 text-2xl font-bold">
          {mode === "register"
            ? isTech
              ? "تم استلام طلب انضمامك!"
              : "تم إنشاء حسابك بنجاح!"
            : `أهلاً بعودتك${form.fullName ? `، ${form.fullName.split(" ")[0]}` : ""}!`}
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-7 text-muted">
          {mode === "register" && isTech
            ? "سيتواصل معك فريق اعتماد الفنيين خلال 24 ساعة لحجز موعد الاختبار العملي ومراجعة المستندات."
            : `تم الدخول عبر ${signedInVia} (بيئة تجريبية — لم يتم إنشاء جلسة حقيقية).`}
        </p>
        <div className="mt-7 grid w-full max-w-sm gap-3">
          {isTech ? (
            <ButtonLink href={routes.faq + "?category=technicians"} fullWidth size="lg">
              شروط وأسئلة انضمام الفنيين
            </ButtonLink>
          ) : (
            <>
              <ButtonLink href={routes.track} fullWidth size="lg">
                متابعة طلباتي الحالية
              </ButtonLink>
              <ButtonLink href={routes.request} variant="mint" fullWidth size="lg">
                طلب صيانة جديد
              </ButtonLink>
            </>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              setStatus("idle");
              setForm(initialForm);
            }}
          >
            العودة لنموذج الدخول
          </Button>
        </div>
      </div>
    );
  }

  /* ---------- Form ---------- */
  const busy = status === "loading";
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-300/70 px-3 py-1 text-xs font-semibold text-teal-700">
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            {content.portalBadge}
          </span>
          <h2 id="auth-title" className="mt-3 text-[1.75rem] leading-tight font-bold sm:text-[2.25rem]">
            {mode === "login" ? "تسجيل الدخول إلى حسابك" : role === "technician" ? "انضم كفني معتمد" : "إنشاء حساب جديد"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {mode === "login"
              ? role === "technician"
                ? "مرحباً بك! ادخل لاستقبال طلبات منطقتك ومتابعة مستحقاتك."
                : "مرحباً بك مجدداً! أدخل بياناتك للوصول إلى طلباتك وفواتيرك وضمان أجهزتك في أسوان."
              : "دقيقة واحدة فقط — بيانات بسيطة ويتم التحقق برمز SMS."}
          </p>
        </div>
        <div role="group" aria-label="نوع النموذج" className="flex shrink-0 items-center gap-1 self-start text-sm">
          {(["login", "register"] as const).map((m, i) => (
            <span key={m} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true" className="text-line-strong">/</span>}
              <button
                type="button"
                aria-pressed={mode === m}
                onClick={() => onModeChange(m)}
                className={cn(
                  "rounded-lg px-3 py-1.5 transition-colors",
                  mode === m ? "bg-subtle font-bold text-navy-800" : "text-muted hover:text-ink",
                )}
              >
                {m === "login" ? "دخول" : "تسجيل جديد"}
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Social (official brand marks to be added from Google/Apple brand kits) */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {[
          { id: "google", label: "متابعة بواسطة Google", mark: "G" },
          { id: "apple", label: "متابعة بواسطة Apple", mark: "A" },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={busy}
            onClick={() => fakeRequest(p.id === "google" ? "Google" : "Apple")}
            className="inline-flex h-12 items-center justify-center gap-3 rounded-xl border border-line bg-canvas-alt text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-surface disabled:opacity-60"
          >
            <span
              aria-hidden="true"
              data-slot={`brand-${p.id}`}
              className="grid size-6 place-items-center rounded-full border border-line-strong bg-surface text-xs font-bold"
              dir="ltr"
            >
              {p.mark}
            </span>
            {p.label}
          </button>
        ))}
      </div>

      <div className="my-6 flex items-center gap-4 text-xs text-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        أو عبر بيانات الاعتماد
        <span className="h-px flex-1 bg-line" />
      </div>

      <form noValidate onSubmit={onSubmit} aria-labelledby="auth-title" className="space-y-5">
        {mode === "register" && (
          <Field label={role === "technician" ? "اسم الفني أو الورشة" : "الاسم الكامل"} required error={errors.fullName}>
            {(a11y) => (
              <TextInput
                {...a11y}
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                autoComplete="name"
                placeholder="مثال: أحمد عبد الرحيم المنشاوي"
                icon={<UserRound />}
              />
            )}
          </Field>
        )}

        <Field label="رقم الهاتف أو البريد الإلكتروني" required error={errors.identifier}>
          {(a11y) => (
            <TextInput
              {...a11y}
              value={form.identifier}
              onChange={(e) => set("identifier", e.target.value)}
              dir="ltr"
              className="text-end"
              prefix={form.identifier.includes("@") ? undefined : "+20"}
              autoComplete="username"
              placeholder="010 1234 5678 / user@aswan.eg"
              icon={<Smartphone />}
            />
          )}
        </Field>

        <Field
          label="كلمة المرور"
          required
          error={errors.password}
          hint={mode === "register" ? "8 أحرف على الأقل، يفضل أن تحتوي على أرقام." : undefined}
          aside={
            mode === "login" ? (
              <button type="button" onClick={onForgot} className="font-semibold text-teal-700 hover:underline">
                نسيت كلمة المرور؟
              </button>
            ) : undefined
          }
        >
          {(a11y) => (
            <div className="relative">
              <TextInput
                {...a11y}
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                dir="ltr"
                className="pl-12 text-end"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                aria-pressed={showPassword}
                className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:bg-line hover:text-ink"
              >
                {showPassword ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
              </button>
            </div>
          )}
        </Field>

        {mode === "register" && role === "technician" && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="التخصص الرئيسي" required error={errors.specialty}>
              {(a11y) => (
                <SelectInput
                  {...a11y}
                  value={form.specialty}
                  onChange={(e) => set("specialty", e.target.value)}
                  placeholder="اختر التخصص"
                  icon={<Wrench />}
                  options={services.map((s) => ({ value: s.slug, label: s.shortTitle }))}
                />
              )}
            </Field>
            <Field label="منطقة الورشة" required error={errors.district}>
              {(a11y) => (
                <SelectInput
                  {...a11y}
                  value={form.district}
                  onChange={(e) => set("district", e.target.value)}
                  placeholder="اختر المركز"
                  icon={<MapPin />}
                  options={districts.map((d) => ({ value: d.id, label: d.name }))}
                />
              )}
            </Field>
          </div>
        )}

        {mode === "login" ? (
          <label className="flex cursor-pointer items-center gap-3 text-sm text-body">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(e) => set("remember", e.target.checked)}
              className="size-5 accent-navy-800"
            />
            تذكر بيانات هذا الجهاز لمدة 30 يوماً
          </label>
        ) : (
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-body">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={(e) => set("acceptTerms", e.target.checked)}
                aria-invalid={errors.acceptTerms ? true : undefined}
                className="mt-0.5 size-5 shrink-0 accent-navy-800"
              />
              <span>
                أوافق على{" "}
                <Link href={routes.terms} className="font-semibold text-teal-700 underline underline-offset-2">
                  الشروط والأحكام
                </Link>{" "}
                و
                <Link href={routes.privacy} className="font-semibold text-teal-700 underline underline-offset-2">
                  سياسة الخصوصية
                </Link>
              </span>
            </label>
            {errors.acceptTerms && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-danger-600">
                {errors.acceptTerms}
              </p>
            )}
          </div>
        )}

        <div aria-live="polite">
          {notice && <p className="rounded-xl bg-mint-100 px-4 py-3 text-sm text-teal-700">{notice}</p>}
        </div>

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={busy}
          aria-busy={busy}
          className="h-14 text-base"
          trailingIcon={
            busy ? <Loader2 aria-hidden="true" className="size-5 animate-spin" /> : <ArrowLeft aria-hidden="true" className="size-5" />
          }
        >
          {busy ? "جاري التحقق..." : content.submitLabel[mode]}
        </Button>
      </form>

      {role === "customer" ? (
        <ButtonLink
          href={routes.request}
          variant="mint"
          fullWidth
          size="lg"
          className="mt-4 h-14 font-bold"
          icon={<Gauge aria-hidden="true" className="size-5" />}
        >
          المتابعة كزائر لطلب الصيانة فوراً دون تسجيل
        </ButtonLink>
      ) : (
        <ButtonLink
          href={`${routes.faq}?category=technicians`}
          variant="mint"
          fullWidth
          size="lg"
          className="mt-4 h-14 font-bold"
          icon={<Lock aria-hidden="true" className="size-5" />}
        >
          تعرّف على شروط الاعتماد والعمولة
        </ButtonLink>
      )}

      <p className="mt-6 text-center text-sm text-muted">
        {mode === "login" ? "ليس لديك حساب على المنصة حتى الآن؟ " : "لديك حساب بالفعل؟ "}
        <button
          type="button"
          onClick={() => onModeChange(mode === "login" ? "register" : "login")}
          className="font-bold text-navy-800 underline-offset-4 hover:underline"
        >
          {mode === "login" ? "إنشاء حساب جديد مجاناً" : "تسجيل الدخول"}
        </button>
      </p>
    </div>
  );
}

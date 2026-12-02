"use client";

import { useId, useState, type FormEvent } from "react";
import { Hash, Phone, Radar } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface TrackingSearchProps {
  defaultId: string;
  defaultPhone: string;
  error?: string | null;
  onSearch: (id: string, phone: string) => void;
}

/** Navy hero with the order-ID + phone lookup form and two trust stats. */
export function TrackingSearch({ defaultId, defaultPhone, error, onSearch }: TrackingSearchProps) {
  const [id, setId] = useState(defaultId);
  const [phone, setPhone] = useState(defaultPhone);
  const idField = useId();
  const phoneField = useId();
  const errorId = useId();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(id, phone);
  };

  return (
    <section
      aria-labelledby="track-title"
      className="relative isolate overflow-hidden rounded-[1.5rem] bg-navy-800 p-6 text-white shadow-raised sm:p-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_100%_0%,rgb(31_90_122/0.7),transparent_60%),radial-gradient(60%_100%_at_0%_100%,rgb(11_37_69/0.9),transparent_70%)]"
      />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/85">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mint-300" />
            نظام المتابعة الحية ومراقبة الجودة • أسوان
          </span>
          <h1 id="track-title" className="mt-4 text-2xl leading-tight font-bold text-white sm:text-4xl">
            تتبع مسار صيانة جهازك خطوة بخطوة
          </h1>
          <p className="mt-3 text-sm leading-7 text-white/75">
            أدخل كود الحجز ورقم الهاتف المسجل للتحقق من الموقف التشغيلي، جدول زيارة الفني، وضمان قطع الغيار الأصلية في
            كافة مدن ومراكز المحافظة.
          </p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 divide-x divide-x-reverse divide-white/15 rounded-2xl bg-white/10 px-2 py-4 backdrop-blur">
          <div className="flex flex-col-reverse items-center px-5 text-center">
            <dt className="mt-1 text-[11px] text-white/70">ضمان منصة FixIt</dt>
            <dd className="text-2xl font-bold text-white tabular-nums">6 أشهر</dd>
          </div>
          <div className="flex flex-col-reverse items-center px-5 text-center">
            <dt className="mt-1 text-[11px] text-white/70">نسبة إنجاز في الموعد</dt>
            <dd className="text-2xl font-bold text-mint-300 tabular-nums" dir="ltr">
              98.4%
            </dd>
          </div>
        </dl>
      </div>

      <form
        onSubmit={submit}
        noValidate
        aria-label="البحث عن طلب"
        className="mt-8 grid gap-3 rounded-2xl bg-surface p-3 text-ink shadow-raised md:grid-cols-[1fr_1fr_auto]"
      >
        <label htmlFor={idField} className="flex items-center gap-3 rounded-xl border border-line px-4 py-2.5 focus-within:border-teal-600">
          <Hash aria-hidden="true" className="size-5 shrink-0 text-teal-600" />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] text-muted">رقم طلب الإصلاح</span>
            <input
              id={idField}
              value={id}
              onChange={(e) => setId(e.target.value)}
              dir="ltr"
              autoComplete="off"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="w-full bg-transparent text-end text-lg font-bold tracking-wide text-navy-800 uppercase tabular-nums focus:outline-none"
            />
          </span>
          <span className="hidden rounded-md bg-mint-300/70 px-2 py-0.5 text-[10px] font-semibold text-teal-700 sm:inline">
            معرف فوري
          </span>
        </label>
        <label htmlFor={phoneField} className="flex items-center gap-3 rounded-xl border border-line px-4 py-2.5 focus-within:border-teal-600">
          <Phone aria-hidden="true" className="size-5 shrink-0 text-teal-600" />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] text-muted">رقم الموبايل المسجل</span>
            <input
              id={phoneField}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              dir="ltr"
              inputMode="tel"
              autoComplete="tel-national"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="w-full bg-transparent text-end text-lg font-bold text-navy-800 tabular-nums focus:outline-none"
            />
          </span>
        </label>
        <Button type="submit" size="lg" className="h-auto min-h-14 md:px-8" icon={<Radar aria-hidden="true" className="size-5" />}>
          تتبع الطلب الآن
        </Button>
      </form>
      {error && (
        <p id={errorId} role="alert" className="mt-3 rounded-xl bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {error}
        </p>
      )}
    </section>
  );
}

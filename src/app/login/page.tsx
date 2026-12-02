import type { Metadata } from "next";
import { Suspense } from "react";
import { Info, Map as MapIcon } from "lucide-react";
import { authStats } from "@/data/auth";
import { districts } from "@/data/districts";
import type { AuthMode, AuthRole } from "@/types";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "ادخل لحسابك في FixIt Aswan لمتابعة طلبات الصيانة والفواتير والضمان، أو انضم كفني معتمد في أسوان.",
  robots: { index: false },
};

/** /login — supports ?role=technician and ?mode=register deep links. */
export default function LoginPage(props: PageProps<"/login">) {
  const stats = <AuthStats />;
  return (
    <div className="container-page space-y-8 py-8 sm:py-10">
      <DemoNotice />
      {/* Static shell renders the default (customer login); params stream in. */}
      <Suspense fallback={<AuthScreen below={stats} />}>
        <AuthWithParams searchParams={props.searchParams} below={stats} />
      </Suspense>
      <ServiceCentersStrip />
    </div>
  );
}

async function AuthWithParams({
  searchParams,
  below,
}: {
  searchParams: PageProps<"/login">["searchParams"];
  below: React.ReactNode;
}) {
  const sp = await searchParams;
  const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const role: AuthRole = pick(sp.role) === "technician" ? "technician" : "customer";
  const mode: AuthMode = pick(sp.mode) === "register" ? "register" : "login";
  return <AuthScreen initialRole={role} initialMode={mode} below={below} />;
}

function DemoNotice() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-canvas-alt px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="flex items-start gap-3 text-sm leading-7 text-body">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mint-300/70 text-teal-700">
          <Info aria-hidden="true" className="size-4" />
        </span>
        <span>
          <strong className="font-bold text-ink">واجهة تجريبية: </strong>
          تتطلب عملية المصادقة الفعلية خادماً متصلاً. يتم محاكاة النماذج وتغيير الحالات محلياً لأغراض المعاينة وتجربة
          المستخدم.
        </span>
      </p>
      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-card sm:self-auto">
        <span aria-hidden="true" className="size-2 rounded-full bg-teal-600" />
        بيئة اختبار نشطة
      </span>
    </div>
  );
}

function AuthStats() {
  return (
    <dl className="grid grid-cols-3 gap-3">
      {authStats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col-reverse items-center rounded-2xl border border-line bg-surface p-4 text-center shadow-card"
        >
          <dt className="mt-1 text-xs text-muted">{s.label}</dt>
          <dd className="text-xl font-bold text-navy-800 tabular-nums sm:text-2xl" dir="ltr">
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ServiceCentersStrip() {
  return (
    <section
      aria-labelledby="centers-title"
      className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-300/70 text-teal-700">
          <MapIcon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="centers-title" className="text-base font-bold">
            مراكز وقرى محافظة أسوان المخدومة فورياً
          </h2>
          <p className="text-xs text-muted">يصلك الفني المعتمد خلال ساعتين إلى 24 ساعة كحد أقصى بحسب جدول مواعيدك.</p>
        </div>
      </div>
      <ul className="flex flex-wrap gap-2">
        {districts
          .filter((d) => d.coverage !== "on-demand")
          .map((d) => (
            <li key={d.id} className="inline-flex items-center gap-2 rounded-xl bg-subtle px-3 py-2 text-sm text-body">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-600" />
              {d.name}
            </li>
          ))}
      </ul>
    </section>
  );
}

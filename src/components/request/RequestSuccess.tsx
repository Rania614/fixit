import { CircleCheckBig, Home, Radar } from "lucide-react";
import { routes } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

/** Confirmation screen after the wizard is submitted. */
export function RequestSuccess({
  orderId,
  phone,
  contactMethod,
}: {
  orderId: string;
  phone: string;
  contactMethod: "whatsapp" | "call";
}) {
  const trackHref = { pathname: routes.track, query: { id: orderId, phone } };

  return (
    <div className="flex flex-col items-center px-2 py-8 text-center sm:py-12">
      <span className="grid size-20 place-items-center rounded-full bg-mint-300 text-teal-700">
        <CircleCheckBig aria-hidden="true" className="size-10" />
      </span>
      <h2 tabIndex={-1} data-step-heading className="mt-6 text-2xl font-bold sm:text-3xl">
        تم تأكيد حجز الفحص بنجاح!
      </h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
        سنتواصل معك {contactMethod === "whatsapp" ? "عبر واتساب" : "بمكالمة هاتفية"} خلال 30 دقيقة لتأكيد الموعد
        وإرسال بيانات الفني المعتمد.
      </p>

      <div className="mt-6 rounded-2xl border border-dashed border-teal-600 bg-mint-50 px-8 py-4">
        <p className="text-xs text-muted">رقم طلب الإصلاح</p>
        <p dir="ltr" className="mt-1 text-2xl font-bold tracking-wider text-navy-800 tabular-nums">
          {orderId}
        </p>
      </div>

      <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
        <ButtonLink href={trackHref} size="lg" fullWidth icon={<Radar aria-hidden="true" className="size-5" />}>
          تتبع الطلب الآن
        </ButtonLink>
        <ButtonLink href={routes.home} variant="subtle" size="lg" fullWidth icon={<Home aria-hidden="true" className="size-5" />}>
          العودة للرئيسية
        </ButtonLink>
      </div>
    </div>
  );
}

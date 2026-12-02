import { Hammer } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** 404 — also shown for Phase 2/3 routes that are linked but not built yet. */
export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-mint-300/70 text-teal-700">
        <Hammer aria-hidden="true" className="size-8" />
      </span>
      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">الصفحة دي لسه تحت التصليح</h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
        الصفحة المطلوبة غير موجودة أو قيد التطوير حالياً. تقدر ترجع للرئيسية أو تستكشف خدماتنا.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">الرئيسية</ButtonLink>
        <ButtonLink href="/services" variant="mint">
          استكشف الخدمات
        </ButtonLink>
      </div>
    </div>
  );
}

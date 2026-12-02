import { Award } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** Closing strip: "معايير ورش FixIt في محافظة أسوان". */
export function StandardsBanner() {
  return (
    <section
      aria-labelledby="standards-title"
      className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-canvas-alt p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-white">
          <Award aria-hidden="true" className="size-6" />
        </span>
        <div>
          <h2 id="standards-title" className="text-base font-bold sm:text-lg">
            معايير ورش <span dir="ltr">FixIt</span> في محافظة أسوان
          </h2>
          <p className="mt-1 text-xs leading-6 text-muted">
            جميع الورش الشريكة تخضع لفحص ميداني دوري، ويحمل كل فني بطاقة هوية رقمية معتمدة تتحقق منها
            عند الاستلام.
          </p>
        </div>
      </div>
      <ButtonLink href="/about#partners" variant="outline" className="shrink-0">
        تعرف على شركائنا
      </ButtonLink>
    </section>
  );
}

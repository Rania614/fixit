import Link from "next/link";
import { Wrench } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Logo lockup: navy tile + "FixIt Aswan" + tagline. */
export function BrandMark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — الصفحة الرئيسية`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-800 text-white shadow-card transition-transform group-hover:rotate-[-6deg]">
        <Wrench aria-hidden="true" className="size-5" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-tight">
        <span dir="ltr" className="text-start text-base font-bold tracking-tight text-ink">
          FixIt <span className="font-semibold text-navy-600">Aswan</span>
        </span>
        {!compact && (
          <span className="text-[11px] font-medium text-muted">
            {site.tagline} • {site.region}
          </span>
        )}
      </span>
    </Link>
  );
}

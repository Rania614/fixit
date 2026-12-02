import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn, formatEGP } from "@/lib/utils";
import type { Service } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { ctaLinks } from "@/data/site";

/** Catalog card: image (chip + badge) · title · description · issue tags · price · CTAs. */
export function ServiceCard({ service }: { service: Service }) {
  const detailHref = `/services/${service.slug}`;

  return (
    <article
      aria-labelledby={`svc-${service.slug}`}
      className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-3 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-raised"
    >
      <ImageSlot
        {...service.image}
        aspect="aspect-[16/11]"
        sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 92vw"
        className="rounded-2xl"
      >
        <span
          className={cn(
            "absolute start-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold shadow-card",
            service.chipHighlight ? "bg-mint-300 text-navy-900" : "bg-surface/95 text-ink",
          )}
        >
          {service.chipHighlight && <Icon name="sun" className="size-3.5" />}
          {service.chip}
        </span>
        <span
          className={cn(
            "absolute end-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-white",
            service.badge.tone === "teal" ? "bg-teal-600" : "bg-navy-800/95",
          )}
        >
          <Icon name={service.badge.icon} className="size-3.5" />
          {service.badge.label}
        </span>
      </ImageSlot>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <div className="flex items-start gap-3">
          <IconTile name={service.icon} tone="sky" size="sm" className="mt-1" />
          <h3 id={`svc-${service.slug}`} className="text-lg leading-snug font-bold">
            <Link href={detailHref} className="hover:text-teal-700">
              {service.title}
            </Link>
          </h3>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>

        <p className="mt-4 text-xs font-medium text-muted">أبرز الأعطال المعالجة:</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {service.commonIssues.map((issue) => (
            <li key={issue} className="rounded-lg bg-subtle px-2.5 py-1 text-xs text-body">
              {issue}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-muted">
            سعر استرشادي للفحص:
            <span className="font-semibold text-teal-600">يبدأ من</span>
            <span className="text-lg font-bold whitespace-nowrap text-ink tabular-nums">
              {formatEGP(service.inspectionFrom)}
            </span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <ButtonLink
              href={`${ctaLinks.request}?service=${service.slug}`}
              size="sm"
              className="h-10 flex-1 basis-28 px-3"
              trailingIcon={<ArrowLeft aria-hidden="true" className="size-4" />}
            >
              {service.primaryCta}
            </ButtonLink>
            <ButtonLink href={detailHref} variant="subtle" size="sm" className="h-10 flex-1 basis-28 px-3 text-[13px]">
              {service.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

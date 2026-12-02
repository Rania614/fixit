import { CircleCheck } from "lucide-react";
import type { Service, ServiceDetail } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Dark photo banner with trust tags, eyebrow, H1 and description, followed by the specs strip. */
export function DetailHero({ detail, service }: { detail: ServiceDetail; service: Service }) {
  return (
    <section aria-labelledby="detail-title">
      <ImageSlot
        {...detail.heroImage}
        variant="dark"
        priority
        aspect="aspect-auto min-h-[380px] sm:min-h-[400px]"
        sizes="(min-width: 1024px) 820px, 100vw"
        className="rounded-[1.5rem] shadow-raised"
      >
        {/* Legibility gradient over the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/60 to-navy-900/10"
        />
        <ul className="absolute start-5 top-5 flex flex-wrap gap-2 sm:start-6 sm:top-6">
          {detail.heroTags.map((tag, i) => (
            <li
              key={tag}
              className={
                i === 0
                  ? "inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-ink"
                  : "inline-flex items-center gap-1.5 rounded-full bg-mint-300 px-3 py-1.5 text-xs font-semibold text-navy-900"
              }
            >
              <CircleCheck aria-hidden="true" className="size-3.5 text-teal-600" />
              {tag}
            </li>
          ))}
        </ul>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-medium text-mint-300 sm:text-sm">
            <Icon name={service.icon} className="size-4" />
            {detail.eyebrow}
          </p>
          <h1
            id="detail-title"
            className="mt-2 text-2xl leading-tight font-bold text-white sm:text-4xl"
          >
            {detail.heroTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">{detail.heroDescription}</p>
        </div>
      </ImageSlot>

      {/* Specs strip */}
      <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-canvas-alt p-3 sm:p-4 lg:grid-cols-4">
        {detail.specs.map((spec) => (
          <div key={spec.label} className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-navy-800 shadow-card">
              <Icon name={spec.icon} className="size-5" />
            </span>
            <div className="flex min-w-0 flex-col-reverse">
              <dt className="text-[11px] text-muted">{spec.label}</dt>
              <dd className="text-sm font-bold text-ink tabular-nums">{spec.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

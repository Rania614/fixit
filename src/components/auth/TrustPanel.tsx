import { BadgeCheck } from "lucide-react";
import { authRoles } from "@/data/auth";
import type { AuthRole } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { RatingPill } from "@/components/ui/RatingPill";

/** Dark navy reassurance panel — content follows the selected role. */
export function TrustPanel({ role }: { role: AuthRole }) {
  const { panel } = authRoles[role];
  return (
    <section
      aria-labelledby="trust-panel-title"
      className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy-800 p-6 text-white shadow-raised sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_0%_100%,rgb(15_110_92/0.45),transparent_65%),radial-gradient(60%_60%_at_100%_0%,rgb(29_74_114/0.7),transparent_70%)]"
      />
      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
        <BadgeCheck aria-hidden="true" className="size-4 text-mint-300" />
        {panel.badge}
      </span>
      <h2 id="trust-panel-title" className="mt-5 text-3xl leading-[1.3] font-bold text-white sm:text-[2.5rem]">
        {panel.title}
      </h2>
      <p className="mt-4 text-sm leading-8 text-white/75">{panel.description}</p>

      <ul className="mt-6 space-y-3">
        {panel.features.map((f) => (
          <li key={f.title} className="flex items-start gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint-300 text-navy-900">
              <Icon name={f.icon} className="size-5" />
            </span>
            <div>
              <p className="font-bold text-white">{f.title}</p>
              <p className="mt-0.5 text-xs leading-6 text-white/65">{f.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <figure className="mt-6 flex items-start gap-4 border-t border-white/10 pt-6">
        <ImageSlot
          {...panel.review.photo}
          aspect="aspect-square"
          sizes="56px"
          variant="dark"
          className="size-14 shrink-0 rounded-full ring-2 ring-white/20"
          placeholder={<span aria-hidden="true" className="relative text-sm font-bold text-white">{panel.review.initials}</span>}
        />
        <div>
          <RatingPill rating={panel.review.rating} className="[&_svg]:fill-mint-300 [&_svg]:text-mint-300" />
          <blockquote className="mt-2 text-sm leading-7 font-semibold text-white">{panel.review.quote}</blockquote>
          <figcaption className="mt-1 text-xs text-white/60">
            {panel.review.name} — {panel.review.location}
          </figcaption>
        </div>
      </figure>
    </section>
  );
}

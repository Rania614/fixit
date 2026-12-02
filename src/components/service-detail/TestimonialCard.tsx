import type { Testimonial } from "@/types";
import { RatingPill } from "@/components/ui/RatingPill";

/** Customer review card shown under the quote card. */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card">
      <figcaption className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-sky-100 text-sm font-bold text-sky-600"
          >
            {testimonial.initials}
          </span>
          <div>
            <p className="text-sm font-bold text-ink">{testimonial.name}</p>
            <p className="text-xs text-muted">{testimonial.location}</p>
          </div>
        </div>
        <RatingPill rating={testimonial.rating} />
      </figcaption>
      <blockquote className="mt-4 text-xs leading-6 text-muted">“{testimonial.quote}”</blockquote>
    </figure>
  );
}

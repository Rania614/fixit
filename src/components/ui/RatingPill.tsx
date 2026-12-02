import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Read-only star rating with an accessible text equivalent. */
export function RatingPill({
  rating,
  max = 5,
  className,
}: {
  rating: number;
  max?: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`التقييم ${rating} من ${max}`}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn(
            "size-4",
            i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-line text-line",
          )}
        />
      ))}
    </span>
  );
}

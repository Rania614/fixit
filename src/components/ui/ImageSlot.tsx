import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ImageSlotData } from "@/types";

interface ImageSlotProps extends ImageSlotData {
  /** Tailwind aspect class, e.g. "aspect-[16/10]". The slot never changes size when a photo is added. */
  aspect?: string;
  /** `sizes` hint for next/image (responsive loading). */
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Overlays (chips, badges, gradient) rendered above the image. */
  children?: ReactNode;
  /** Placeholder palette: light for cards, dark for hero banners. */
  variant?: "light" | "dark";
  /** Replaces the default icon + slot-name placeholder (e.g. initials in small avatars). */
  placeholder?: ReactNode;
}

/**
 * Image placeholder slot.
 *
 * Drop a real photo in later by setting `src` in the data file (e.g.
 * `src: "/images/services/phones.jpg"`). The wrapper owns the aspect ratio,
 * so swapping placeholder → photo never causes layout shift.
 * Every slot carries `data-slot="<name>"` so it can be found quickly.
 */
export function ImageSlot({
  slot,
  alt,
  src,
  aspect = "aspect-[16/10]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  className,
  children,
  variant = "light",
  placeholder,
}: ImageSlotProps) {
  return (
    <div data-slot={slot} className={cn("relative isolate overflow-hidden", aspect, className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="-z-10 object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            "absolute inset-0 -z-10 grid place-items-center",
            variant === "light"
              ? "bg-[radial-gradient(120%_90%_at_80%_10%,var(--color-mint-100),transparent_60%),linear-gradient(135deg,var(--color-subtle),var(--color-sky-50))]"
              : "bg-[radial-gradient(90%_120%_at_85%_20%,#1f5a7a,transparent_60%),linear-gradient(135deg,var(--color-navy-700),var(--color-navy-900))]",
          )}
        >
          {/* Subtle grid texture so empty slots still look intentional */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 opacity-60 [background-size:28px_28px]",
              variant === "light"
                ? "[background-image:linear-gradient(to_right,rgb(15_41_66/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_41_66/0.05)_1px,transparent_1px)]"
                : "[background-image:linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]",
            )}
          />
          {placeholder ?? (
            <span
              aria-hidden="true"
              className={cn(
                "relative flex items-center gap-1.5 text-[11px] font-medium",
                // Dark (banner) slots carry overlaid copy, so the label moves out of the way.
                variant === "light"
                  ? "flex-col text-muted/70"
                  : "absolute end-4 top-4 hidden text-white/40 sm:flex [&_svg]:size-4",
              )}
            >
              <ImageIcon className="size-7" strokeWidth={1.25} />
              <span dir="ltr">{slot}</span>
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

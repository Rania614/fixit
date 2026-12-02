import { cn } from "@/lib/utils";
import type { Tone } from "@/types";
import { Icon, type IconName } from "./Icon";

const tones: Record<Tone, string> = {
  mint: "bg-mint-300/70 text-teal-700",
  sky: "bg-sky-100 text-sky-600",
  navy: "bg-navy-800 text-white",
  teal: "bg-teal-600 text-white",
  neutral: "bg-subtle text-navy-800",
  danger: "bg-danger-800 text-white",
};

const sizes = {
  sm: "size-8 rounded-lg [&_svg]:size-4",
  md: "size-11 rounded-[var(--radius-tile)] [&_svg]:size-5",
  lg: "size-12 rounded-[var(--radius-tile)] [&_svg]:size-6",
};

/** Rounded square holding an icon — used across category, value and spec cards. */
export function IconTile({
  name,
  tone = "mint",
  size = "md",
  className,
}: {
  name: IconName;
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center", tones[tone], sizes[size], className)}
    >
      <Icon name={name} />
    </span>
  );
}

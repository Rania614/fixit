import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Tone } from "@/types";

const tones: Record<Tone, string> = {
  mint: "bg-mint-100 text-teal-700 ring-mint-200",
  teal: "bg-teal-600 text-white ring-teal-600",
  navy: "bg-navy-800 text-white ring-navy-800",
  sky: "bg-sky-100 text-sky-600 ring-sky-100",
  neutral: "bg-subtle text-muted ring-line",
  danger: "bg-danger-50 text-danger-600 ring-danger-50",
};

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  size?: "sm" | "md";
  className?: string;
}

/** Small pill label (trust badges, status chips, tags). */
export function Badge({ children, tone = "mint", icon, size = "sm", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

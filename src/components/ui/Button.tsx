import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Button / ButtonLink
 * - `primary`  : deep navy CTA (طلب تصليح الآن)
 * - `mint`     : soft mint secondary CTA (استكشف الخدمات)
 * - `subtle`   : light gray chip button (تسجيل الدخول / التفاصيل والأسعار)
 * - `outline`  : white with border
 * - `ghost`    : text-only link style
 */
export type ButtonVariant = "primary" | "mint" | "subtle" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap select-none " +
  "transition-[background-color,color,box-shadow,transform] duration-200 " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy-900 text-white shadow-cta hover:bg-navy-700",
  mint: "bg-mint-300 text-navy-900 hover:bg-mint-400",
  subtle: "bg-subtle text-body hover:bg-line hover:text-ink",
  outline: "border border-line bg-surface text-ink hover:border-line-strong hover:bg-mint-50",
  ghost: "text-navy-800 hover:text-teal-600",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-3.5 text-sm",
  md: "h-11 rounded-xl px-5 text-sm",
  lg: "h-12 rounded-xl px-6 text-base",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered at the start (right side in RTL). */
  icon?: ReactNode;
  /** Icon rendered at the end (left side in RTL) — typically an arrow. */
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
}: Pick<StyleProps, "variant" | "size" | "fullWidth">) {
  return cn(base, variants[variant], variant !== "ghost" && sizes[size], fullWidth && "w-full");
}

type ButtonProps = StyleProps & ComponentProps<"button">;

export function Button({
  variant,
  size,
  icon,
  trailingIcon,
  fullWidth,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClasses({ variant, size, fullWidth }), className)}
      {...props}
    >
      {icon}
      {children}
      {trailingIcon}
    </button>
  );
}

type ButtonLinkProps = StyleProps & ComponentProps<typeof Link>;

export function ButtonLink({
  variant,
  size,
  icon,
  trailingIcon,
  fullWidth,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(buttonClasses({ variant, size, fullWidth }), className)} {...props}>
      {icon}
      {children}
      {trailingIcon}
    </Link>
  );
}

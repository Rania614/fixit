import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  /** Adds hover elevation — use for clickable/linked cards. */
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
} & Omit<ComponentProps<T>, "as" | "children" | "className">;

const paddings = { none: "", sm: "p-4", md: "p-5 sm:p-6", lg: "p-6 sm:p-8" };

/** White surface card with hairline border and soft shadow. */
export function Card<T extends ElementType = "div">({
  as,
  children,
  className,
  interactive,
  padding = "md",
  ...props
}: CardProps<T>) {
  const Cmp = (as ?? "div") as ElementType;
  return (
    <Cmp
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-surface shadow-card",
        paddings[padding],
        interactive &&
          "transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised",
        className,
      )}
      {...props}
    >
      {children}
    </Cmp>
  );
}

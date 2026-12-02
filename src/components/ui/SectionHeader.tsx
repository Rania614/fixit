import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** Small teal kicker above the title (e.g. "دليل الخدمات التخصصية"). */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  /** Optional content on the opposite side (link, legend, helper text). */
  aside?: ReactNode;
  /** Heading level — keep the document outline correct per page. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** `md` for page sections, `sm` for sections inside a content column (detail page). */
  size?: "sm" | "md";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  aside,
  as: Heading = "h2",
  id,
  size = "md",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        size === "md" ? "mb-8 sm:mb-10" : "mb-6",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && <p className="mb-2 text-sm font-semibold text-teal-600">{eyebrow}</p>}
        <Heading
          id={id}
          className={cn(
            "leading-tight font-bold",
            size === "md" ? "text-2xl sm:text-3xl lg:text-[2.125rem]" : "text-xl sm:text-2xl",
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{description}</p>
        )}
      </div>
      {aside && <div className="shrink-0 text-sm text-muted md:max-w-sm">{aside}</div>}
    </div>
  );
}

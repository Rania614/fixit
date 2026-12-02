"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { Faq } from "@/types";

interface AccordionProps {
  items: Faq[];
  /** Index opened on first render (mockup shows the first item open). */
  defaultOpen?: number | null;
  /** Allow several panels open at once. */
  multiple?: boolean;
  className?: string;
}

/**
 * Accessible disclosure accordion (WAI-ARIA pattern):
 * button[aria-expanded][aria-controls] → region[aria-labelledby].
 * Uses CSS grid-rows animation for smooth height transitions.
 */
export function Accordion({ items, defaultOpen = 0, multiple = false, className }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen === null ? [] : [defaultOpen]);

  const toggle = (index: number) =>
    setOpen((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : multiple
          ? [...prev, index]
          : [index],
    );

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div
            key={item.question}
            className={cn(
              "rounded-2xl border bg-surface transition-colors",
              isOpen ? "border-line-strong shadow-card" : "border-line",
            )}
          >
            <h3 className="text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-ink sm:px-6 sm:py-5"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-navy-800 transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="mx-5 border-t border-line pt-4 pb-5 text-sm leading-7 text-muted sm:mx-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Choice<T extends string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  disabled?: boolean;
}

interface ChoiceGroupProps<T extends string> {
  /** Accessible name for the group (visible label lives outside). */
  label: string;
  /** id of a visible label element, preferred over `label`. */
  labelledBy?: string;
  choices: Choice<T>[];
  /** Single value or array of values (when `multiple`). */
  value: T | T[];
  onChange: (value: T) => void;
  multiple?: boolean;
  /** Visual style: compact pills, or larger tiles with icon + description. */
  variant?: "pill" | "tile";
  columns?: string;
  invalid?: boolean;
  className?: string;
}

/**
 * Segmented choice chips (districts, contact method, time slots, symptoms…).
 * Single-select uses radio semantics (role="radio" + aria-checked);
 * multi-select uses toggle buttons (aria-pressed).
 */
export function ChoiceGroup<T extends string>({
  label,
  labelledBy,
  choices,
  value,
  onChange,
  multiple,
  variant = "pill",
  columns,
  invalid,
  className,
}: ChoiceGroupProps<T>) {
  const selected = Array.isArray(value) ? value : [value];
  const groupRef = useRef<HTMLDivElement>(null);

  // Radio-group keyboard model: one tab stop; arrows move + select (RTL-aware).
  const enabled = choices.filter((c) => !c.disabled);
  const focusIndex = Math.max(0, enabled.findIndex((c) => selected.includes(c.value)));
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (multiple) return;
    const keys = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const current = enabled.findIndex((c) => c.value === (e.target as HTMLElement).dataset.value);
    const step =
      e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1;
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? enabled.length - 1 : (current + step + enabled.length) % enabled.length;
    onChange(enabled[next].value);
    groupRef.current?.querySelector<HTMLButtonElement>(`[data-value="${enabled[next].value}"]`)?.focus();
  };

  return (
    <div
      role={multiple ? "group" : "radiogroup"}
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      aria-invalid={invalid || undefined}
      ref={groupRef}
      onKeyDown={onKeyDown}
      className={cn(variant === "tile" ? "grid gap-3" : "flex flex-wrap gap-2", columns, className)}
    >
      {choices.map((c) => {
        const active = selected.includes(c.value);
        return (
          <button
            key={c.value}
            type="button"
            data-value={c.value}
            tabIndex={multiple || c.value === enabled[focusIndex]?.value ? 0 : -1}
            role={multiple ? undefined : "radio"}
            aria-checked={multiple ? undefined : active}
            aria-pressed={multiple ? active : undefined}
            disabled={c.disabled}
            onClick={() => onChange(c.value)}
            className={cn(
              "relative inline-flex items-center gap-2 border text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
              variant === "pill"
                ? "h-11 justify-center rounded-xl px-4"
                : "min-h-14 justify-start rounded-2xl p-4 text-start",
              active
                ? variant === "pill"
                  ? "border-navy-900 bg-navy-900 font-semibold text-white"
                  : "border-teal-600 bg-mint-100 text-ink ring-1 ring-teal-600"
                : cn(
                    "bg-subtle text-body hover:border-line-strong hover:bg-mint-50",
                    invalid ? "border-danger-600/60" : "border-transparent",
                  ),
            )}
          >
            {c.icon && <span className="shrink-0 [&_svg]:size-4">{c.icon}</span>}
            <span className="min-w-0">
              <span className="block">{c.label}</span>
              {c.description && (
                <span className={cn("block text-xs font-normal", active && variant === "pill" ? "text-white/75" : "text-muted")}>
                  {c.description}
                </span>
              )}
            </span>
            {multiple && active && variant === "pill" && <Check aria-hidden="true" className="size-4 shrink-0" />}
            {active && variant === "tile" && (
              <span className="absolute end-3 top-3 grid size-5 place-items-center rounded-full bg-teal-600 text-white">
                <Check aria-hidden="true" className="size-3" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

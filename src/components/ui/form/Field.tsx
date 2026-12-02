"use client";

import { useId, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/** Props spread onto the actual control so label/hint/error are wired for assistive tech. */
export interface FieldControlProps {
  id: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
}

interface FieldProps {
  label: ReactNode;
  required?: boolean;
  /** Muted helper on the opposite side of the label (e.g. "ثلاثي أو ثنائي"). */
  aside?: ReactNode;
  /** Helper text under the control. */
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}

/**
 * Form field wrapper: label (+ required star), optional aside text,
 * control (render prop), hint and inline error.
 */
export function Field({ label, required, aside, hint, error, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("min-w-0", className)}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
          {required && (
            <span aria-hidden="true" className="ms-1 text-danger-600">
              *
            </span>
          )}
        </label>
        {aside && <span className="text-xs text-teal-600">{aside}</span>}
      </div>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": [errorId, hintId].filter(Boolean).join(" ") || undefined,
        "aria-required": required || undefined,
      })}
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger-600">
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1.5 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Shared look for inputs/selects/textareas (filled mint-gray, as in the mockups). */
export const controlClasses =
  "w-full rounded-xl border border-transparent bg-subtle text-sm text-ink placeholder:text-muted/70 " +
  "transition-colors focus:border-teal-600 focus:bg-surface focus:outline-none " +
  "aria-[invalid=true]:border-danger-600 aria-[invalid=true]:bg-danger-50/40";

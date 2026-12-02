import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { controlClasses } from "./Field";

/* --------------------------------------------------------------------------
   Thin, styled wrappers over native controls. Native elements keep
   keyboard/screen-reader behaviour and mobile keyboards (inputMode) for free.
   -------------------------------------------------------------------------- */

interface TextInputProps extends ComponentProps<"input"> {
  /** Icon on the left edge (the end side of the RTL UI), as in the mockups. */
  icon?: ReactNode;
  /** Fixed chip on the right edge (e.g. "EG +20"), as in the mockups — its text renders LTR. */
  prefix?: string;
}

/*
 * Adornments use PHYSICAL sides on purpose: phone/e-mail inputs carry
 * dir="ltr", which would flip logical (ps/pe/start/end) utilities on the
 * input itself while the adornments stay put. When the EN locale ships,
 * mirror these with rtl:/ltr: variants.
 */

export function TextInput({ icon, prefix, className, ...props }: TextInputProps) {
  return (
    <div className="relative">
      <input
        className={cn(controlClasses, "h-12 px-4", icon && "pl-11", prefix && "pr-20", className)}
        {...props}
      />
      {prefix && (
        <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg bg-surface px-2 py-1 text-xs font-semibold text-ink tabular-nums shadow-card">
          <bdi dir="ltr">{prefix}</bdi>
        </span>
      )}
      {icon && (
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted [&_svg]:size-4">
          {icon}
        </span>
      )}
    </div>
  );
}

interface SelectInputProps extends ComponentProps<"select"> {
  icon?: ReactNode;
  placeholder?: string;
  options: { value: string; label: string }[];
}

export function SelectInput({ icon, placeholder, options, className, ...props }: SelectInputProps) {
  return (
    <div className="relative">
      <select
        className={cn(controlClasses, "h-12 appearance-none ps-4 pe-16", className)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted"
      />
      {icon && (
        <span className="pointer-events-none absolute end-10 top-1/2 -translate-y-1/2 text-muted [&_svg]:size-4">
          {icon}
        </span>
      )}
    </div>
  );
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(controlClasses, "min-h-32 resize-y px-4 py-3 leading-7", className)} {...props} />;
}

/** Styled native checkbox row. */
export function CheckboxCard({
  checked,
  onChange,
  title,
  description,
  aside,
  invalid,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  invalid?: boolean;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-4 rounded-2xl border bg-canvas-alt p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-600 sm:p-5",
        invalid ? "border-danger-600" : "border-line",
        className,
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={invalid || undefined}
        className="size-5 shrink-0 accent-navy-800"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-ink sm:text-base">{title}</span>
        {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
      </span>
      {aside && <span className="hidden shrink-0 text-xs text-teal-600 sm:block">{aside}</span>}
    </label>
  );
}

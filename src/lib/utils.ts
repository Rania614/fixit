import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a price in Egyptian pounds.
 * Western digits are used site-wide (as on the Home & Detail mockups) so that
 * prices line up with `tabular-nums` and stay consistent across pages.
 */
export function formatEGP(value: number): string {
  return `${new Intl.NumberFormat("en-US").format(value)} ج.م`;
}

import Link from "next/link";
import { ChevronLeft, House } from "lucide-react";
import type { NavLink } from "@/types";

/** Accessible breadcrumb trail; last item is the current page. */
export function Breadcrumbs({ items }: { items: NavLink[] }) {
  return (
    <nav aria-label="مسار التنقل" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {i === 0 && <House aria-hidden="true" className="size-3.5" />}
              {last ? (
                <span aria-current="page" className="font-medium text-ink">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="hover:text-teal-600">
                    {item.label}
                  </Link>
                  <ChevronLeft aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

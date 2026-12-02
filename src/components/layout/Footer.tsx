import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { districts } from "@/data/districts";
import { footerColumns, legalLinks, site } from "@/data/site";
import { BrandMark } from "./BrandMark";

/** Site footer: brand summary + 3 link columns (+ district chips) + legal bar. */
export function Footer() {
  const [quick, customers, technicians] = footerColumns;

  return (
    <footer className="mt-auto print:hidden border-t border-line bg-canvas-alt">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
        {/* Brand summary */}
        <div className="space-y-5">
          <BrandMark />
          <p className="max-w-xs text-sm leading-7 text-muted">{site.summary}</p>
          <p className="flex items-center gap-2 text-sm text-muted">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-teal-600" />
            {site.address}
          </p>
          <p className="flex items-center gap-2 text-sm text-muted">
            <Phone aria-hidden="true" className="size-4 shrink-0 text-teal-600" />
            <a href={`tel:${site.hotlineTel}`} dir="ltr" className="tabular-nums hover:text-ink">
              {site.hotline} / {site.supportPhone}
            </a>
          </p>
        </div>

        {[quick, customers].map((col) => (
          <FooterLinks key={col.title} title={col.title} links={col.links} />
        ))}

        {/* Technicians + service areas */}
        <div>
          <FooterLinks title={technicians.title} links={technicians.links} />
          <p className="mt-5 mb-3 text-sm font-semibold text-ink">نغطي كافة مراكز أسوان:</p>
          <ul className="flex flex-wrap gap-2" aria-label="مناطق الخدمة">
            {districts
              .filter((d) => d.coverage !== "on-demand")
              .map((d) => (
                <li
                  key={d.id}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-body"
                >
                  {d.name}
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        {/* Bottom padding on mobile leaves room for the floating AI helper. */}
        <div className="container-page flex flex-col gap-4 py-6 pb-24 text-xs text-muted sm:pb-6 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {site.name}. جميع الحقوق محفوظة لأهالي
            محافظة أسوان.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:me-56">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: (typeof footerColumns)[number]) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 text-base font-bold">{title}</h2>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-muted transition-colors hover:text-teal-600">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Cached so the footer stays prerenderable with Cache Components
 * (a bare `new Date()` would force the whole page to be dynamic).
 */
async function CurrentYear() {
  "use cache";
  return <span className="tabular-nums">{new Date().getFullYear()}</span>;
}

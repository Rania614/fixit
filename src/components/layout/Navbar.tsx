"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, UserRound, Wrench, X } from "lucide-react";
import { ctaLinks, mainNav } from "@/data/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { BrandMark } from "./BrandMark";

type Locale = "ar" | "en";

/** Active if exact match for "/", prefix match for sections (e.g. /services/*). */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sticky top navigation.
 * - Desktop: brand · links · language toggle · login · primary CTA · account.
 * - Mobile (< lg): brand · CTA · menu button → slide-down panel.
 * The EN/عربي toggle is UI state only in Phase 1 (i18n wiring comes later).
 */
export function Navbar() {
  const pathname = usePathname();
  // The menu remembers the path it was opened on, so navigating anywhere
  // closes it automatically — no effect / extra render needed.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;
  const setOpen = (value: boolean | ((prev: boolean) => boolean)) =>
    setOpenOnPath((prev) => {
      const next = typeof value === "function" ? value(prev === pathname) : value;
      return next ? pathname : null;
    });
  const [locale, setLocale] = useState<Locale>("ar");

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  // Escape closes the mobile panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOnPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleLocale = () => setLocale((l) => (l === "ar" ? "en" : "ar"));

  return (
    <header className="sticky top-0 z-40 print:hidden border-b border-line/80 bg-surface/90 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        تخطي إلى المحتوى
      </a>

      <nav aria-label="التنقل الرئيسي" className="container-page flex h-[72px] items-center gap-4">
        <BrandMark className="shrink-0" />

        {/* Desktop links */}
        <ul className="ms-2 hidden items-center gap-0.5 xl:flex">
          {mainNav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                    active
                      ? "bg-mint-300 font-semibold text-navy-900"
                      : "text-body hover:bg-mint-50 hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="ms-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === "ar" ? "تغيير اللغة إلى الإنجليزية" : "Switch language to Arabic"}
            className="hidden h-9 items-center gap-1.5 rounded-lg bg-subtle px-3 text-xs font-semibold whitespace-nowrap text-body transition-colors hover:bg-line md:inline-flex"
          >
            <Languages aria-hidden="true" className="size-4" />
            <span dir="ltr" className="tabular-nums">
              <span className={cn(locale === "en" ? "text-ink" : "text-muted")}>EN</span>
              <span className="mx-1 text-line-strong">/</span>
              <span className={cn(locale === "ar" ? "text-ink" : "text-muted")}>عربي</span>
            </span>
          </button>

          <ButtonLink
            href={ctaLinks.login}
            variant="subtle"
            size="sm"
            className="hidden md:inline-flex"
          >
            تسجيل الدخول
          </ButtonLink>

          <ButtonLink
            href={ctaLinks.request}
            size="sm"
            icon={<Wrench aria-hidden="true" className="size-4" />}
            className="max-sm:px-3"
          >
            طلب تصليح الآن
          </ButtonLink>

          <Link
            href={ctaLinks.login}
            aria-label="حسابي"
            className="hidden size-9 place-items-center rounded-full bg-navy-800 text-white transition-colors hover:bg-navy-700 xl:grid"
          >
            <UserRound aria-hidden="true" className="size-4" />
          </Link>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="grid size-10 place-items-center rounded-xl border border-line text-ink xl:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-surface xl:hidden"
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {mainNav.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-base font-medium",
                    active ? "bg-mint-300 text-navy-900" : "text-body hover:bg-mint-50",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-4">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-subtle text-sm font-semibold"
            >
              <Languages aria-hidden="true" className="size-4" />
              {locale === "ar" ? "English" : "عربي"}
            </button>
            <ButtonLink href={ctaLinks.login} variant="outline">
              تسجيل الدخول
            </ButtonLink>
          </li>
        </ul>
      </div>
    </header>
  );
}

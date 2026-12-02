"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ListFilter, MapPin, Search, SearchX } from "lucide-react";
import { districts } from "@/data/districts";
import { serviceCategories, services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { District, ServiceCategoryId } from "@/types";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ServiceCard } from "./ServiceCard";

type SortKey = "popular" | "price-asc" | "price-desc";
const sortLabels: Record<SortKey, string> = {
  popular: "الأكثر طلباً وتكراراً",
  "price-asc": "الأقل سعراً للفحص",
  "price-desc": "الأعلى سعراً للفحص",
};

/** Normalise Arabic text for forgiving search (أ/إ/آ → ا, ة → ه, ى → ي, strip tashkeel). */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ً-ْ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

/**
 * Container for the catalog: owns filter state and derives the visible list.
 * The sidebar is passed in as `sidebar` so it can stay a Server Component.
 */
export function ServicesExplorer({
  sidebar,
  footer,
  initialCategory,
}: {
  sidebar: ReactNode;
  footer?: ReactNode;
  initialCategory?: ServiceCategoryId;
}) {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState<District["id"] | "all">("all");
  const [sort, setSort] = useState<SortKey>("popular");
  const [category, setCategory] = useState<ServiceCategoryId | "all">(initialCategory ?? "all");
  // Keep typing snappy: filter on a deferred copy of the query.
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const q = normalize(deferredQuery);
    const list = services.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (district !== "all" && !s.availableIn.includes(district)) return false;
      if (!q) return true;
      const haystack = normalize([s.title, s.chip, s.description, ...s.commonIssues].join(" "));
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
    return list.sort((a, b) =>
      sort === "popular"
        ? b.popularity - a.popularity
        : sort === "price-asc"
          ? a.inspectionFrom - b.inspectionFrom
          : b.inspectionFrom - a.inspectionFrom,
    );
  }, [deferredQuery, category, district, sort]);

  const hasFilters = query !== "" || district !== "all" || category !== "all";
  const reset = () => {
    setQuery("");
    setDistrict("all");
    setCategory("all");
  };

  return (
    <>
      {/* ---------- Filter bar ---------- */}
      <section
        aria-label="البحث وتصفية الخدمات"
        className="rounded-[var(--radius-card)] border border-line bg-surface p-4 shadow-card sm:p-5"
      >
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
          <label className="relative block">
            <span className="sr-only">ابحث عن نوع الجهاز أو العطل</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن نوع الجهاز أو العطل (مثال: شاشة مكسورة، تسريب مياه، كمبروسر)..."
              className="h-12 w-full rounded-xl border border-transparent bg-subtle ps-12 pe-4 text-sm text-ink placeholder:text-muted/80 focus:border-teal-600 focus:bg-surface focus:outline-none"
            />
          </label>

          <SelectField
            label="المنطقة"
            icon={<MapPin aria-hidden="true" className="size-4 text-teal-600" />}
            value={district}
            onChange={(v) => setDistrict(v as District["id"] | "all")}
            options={[
              { value: "all", label: "كافة مراكز ومناطق أسوان" },
              ...districts.map((d) => ({ value: d.id, label: d.name })),
            ]}
          />

          <SelectField
            label="الترتيب"
            icon={<ListFilter aria-hidden="true" className="size-4 text-muted" />}
            value={sort}
            onChange={(v) => setSort(v as SortKey)}
            options={(Object.keys(sortLabels) as SortKey[]).map((k) => ({
              value: k,
              label: sortLabels[k],
            }))}
          />
        </div>

        {/* Category pills — horizontally scrollable on small screens */}
        <div
          role="group"
          aria-label="الفئات"
          className="scrollbar-none -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-5 sm:px-5"
        >
          <Pill active={category === "all"} onClick={() => setCategory("all")}>
            الكل ({serviceCategories.length} فئات)
          </Pill>
          {serviceCategories.map((c) => (
            <Pill key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
              <Icon name={c.icon} className="size-4" />
              {c.label}
            </Pill>
          ))}
        </div>
      </section>

      {/* ---------- Results + sidebar ---------- */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-10">
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <p aria-live="polite">
              النتائج المعروضة:{" "}
              <span className="rounded-full bg-subtle px-3 py-1 font-semibold text-ink tabular-nums">
                {visible.length} خدمات رئيسية
              </span>
            </p>
            <p className="text-xs">فحص منزلي متاح • إمكانية النقل لورش الصيانة</p>
          </div>

          {visible.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((s) => (
                <li key={s.slug}>
                  <ServiceCard service={s} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
              <SearchX aria-hidden="true" className="size-10 text-muted" />
              <p className="mt-4 font-bold text-ink">لا توجد خدمات مطابقة لبحثك</p>
              <p className="mt-1 text-sm text-muted">
                جرّب كلمات أخرى، أو اسأل المساعد الذكي عن العطل.
              </p>
              {hasFilters && (
                <Button variant="outline" size="sm" className="mt-5" onClick={reset}>
                  مسح عوامل التصفية
                </Button>
              )}
            </div>
          )}

          {footer && <div className="mt-10">{footer}</div>}
        </div>

        <aside aria-label="مساعدة ومعلومات التغطية" className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {sidebar}
        </aside>
      </div>
    </>
  );
}

/* ---------- Small private presentational helpers ---------- */

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border px-4 text-sm font-medium whitespace-nowrap transition-colors",
        active
          ? "border-navy-900 bg-navy-900 font-semibold text-white"
          : "border-line bg-surface text-body hover:border-line-strong hover:bg-mint-50",
      )}
    >
      {children}
    </button>
  );
}

function SelectField({
  label,
  icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: ReactNode;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2">{icon}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full appearance-none rounded-xl border border-transparent bg-subtle ps-11 pe-10 text-sm text-ink focus:border-teal-600 focus:bg-surface focus:outline-none"
      >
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
    </label>
  );
}

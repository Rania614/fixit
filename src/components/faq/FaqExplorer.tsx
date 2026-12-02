"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { BadgeCheck, LayoutGrid, Search, SearchX, X } from "lucide-react";
import { faqCategories, faqLastUpdated, faqQuickSearches, faqs } from "@/data/faqs";
import { matchesQuery } from "@/lib/text";
import { cn } from "@/lib/utils";
import type { FaqCategoryId, FaqItem } from "@/types";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type CategoryFilter = FaqCategoryId | "all";

/** Rich answer: paragraph + optional numbered steps. */
function renderAnswer(item: FaqItem): ReactNode {
  if (!item.steps) return item.answer;
  return (
    <>
      <p>{item.answer}</p>
      <ol className="mt-4 space-y-3">
        {item.steps.map((step, i) => (
          <li key={step.title} className="flex items-start gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint-300 text-xs font-bold text-teal-700 tabular-nums">
              {i + 1}
            </span>
            <p className="pt-0.5">
              <strong className="font-bold text-ink">{step.title}</strong> {step.text}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

/**
 * Container for the FAQ centre: hero search, quick pills, category tabs and
 * the filtered accordion. The sidebar stays server-rendered (passed in).
 */
export function FaqExplorer({
  sidebar,
  initialCategory = "all",
  initialQuery = "",
}: {
  sidebar: ReactNode;
  initialCategory?: CategoryFilter;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: faqs.length };
    for (const f of faqs) map[f.category] = (map[f.category] ?? 0) + 1;
    return map;
  }, []);

  const visible = useMemo(
    () =>
      faqs.filter(
        (f) =>
          (category === "all" || f.category === category) &&
          matchesQuery(
            [f.question, f.answer, ...(f.steps?.flatMap((s) => [s.title, s.text]) ?? []), ...(f.keywords ?? [])].join(" "),
            deferredQuery,
          ),
      ),
    [category, deferredQuery],
  );

  const items: AccordionItem[] = visible.map((f) => ({
    id: f.id,
    question: f.question,
    answer: renderAnswer(f),
    icon: <Icon name={f.icon} />,
  }));

  const runQuickSearch = (q: string) => {
    setQuery(q);
    setCategory("all");
  };

  return (
    <>
      {/* ---------- Hero + search ---------- */}
      <section
        aria-labelledby="faq-title"
        className="relative overflow-hidden bg-[radial-gradient(60%_80%_at_20%_0%,var(--color-mint-100),transparent_70%),radial-gradient(50%_70%_at_90%_10%,var(--color-sky-50),transparent_70%)] bg-canvas-alt"
      >
        <div className="container-page flex flex-col items-center py-14 text-center sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-300/70 px-4 py-1.5 text-xs font-semibold text-teal-700">
            <BadgeCheck aria-hidden="true" className="size-4" />
            مركز المساعدة والدليل المعرفي الموحد • محافظة أسوان
          </span>
          <h1 id="faq-title" className="mt-6 text-3xl leading-tight font-bold sm:text-[2.75rem]">
            كيف يمكننا مساعدتك اليوم في تصليح أجهزتك؟
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-muted sm:text-base">
            إجابات رسمية وشفافة حول منظومة الصيانة المنزلية، التسعير الاسترشادي بالجنيه المصري، تفاصيل الضمان المعتمد،
            ومناطق الخدمة في أسوان.
          </p>

          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mt-8 w-full max-w-2xl">
            <label htmlFor="faq-search" className="sr-only">
              ابحث في الأسئلة الشائعة
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute start-5 top-1/2 size-5 -translate-y-1/2 text-navy-800" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث بالكلمات الدلالية مثل: تكلفة الفحص، فترة الضمان، كوم أمبو، ثلاجة، غسالة..."
              className="h-15 w-full rounded-2xl border border-line bg-surface ps-14 pe-12 text-sm text-ink shadow-raised placeholder:text-muted/80 focus:border-teal-600 focus:outline-none sm:text-base [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="مسح البحث"
                className="absolute end-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:bg-subtle"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-muted">الأسئلة الأكثر بحثاً:</span>
            {faqQuickSearches.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => runQuickSearch(p.query)}
                aria-pressed={query === p.query}
                className={cn(
                  "rounded-full border px-3 py-1.5 transition-colors",
                  query === p.query
                    ? "border-teal-600 bg-mint-100 font-semibold text-teal-700"
                    : "border-line bg-surface/80 text-body hover:border-line-strong hover:bg-surface",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Category tabs ---------- */}
      <div className="border-y border-line bg-canvas">
        <div className="container-page py-3">
          <div role="group" aria-label="تصنيفات الأسئلة" className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <CategoryTab active={category === "all"} count={counts.all} onClick={() => setCategory("all")} icon={<LayoutGrid />}>
              جميع الأسئلة
            </CategoryTab>
            {faqCategories.map((c) => (
              <CategoryTab
                key={c.id}
                active={category === c.id}
                count={counts[c.id] ?? 0}
                onClick={() => setCategory(c.id)}
                icon={<Icon name={c.icon} />}
              >
                {c.label}
              </CategoryTab>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- List + sidebar ---------- */}
      <div className="container-page grid gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
        <section aria-label="قائمة الأسئلة" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <p aria-live="polite">
              {deferredQuery.trim() ? (
                <>
                  تم العثور على <strong className="text-ink tabular-nums">{visible.length}</strong> نتيجة لـ «
                  {deferredQuery.trim()}»
                </>
              ) : (
                <>
                  <strong className="text-ink tabular-nums">{visible.length}</strong> سؤال معروض
                </>
              )}
            </p>
            <p className="flex items-center gap-2 text-xs text-teal-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-teal-600" />
              محدّث تلقائياً لشهر {faqLastUpdated}
            </p>
          </div>
          {items.length > 0 ? (
            // Re-mount on filter change so the first result opens fresh.
            <Accordion key={`${category}|${deferredQuery}`} items={items} defaultOpen={0} />
          ) : (
            <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
              <SearchX aria-hidden="true" className="size-10 text-muted" />
              <p className="mt-4 font-bold text-ink">لا توجد أسئلة مطابقة لبحثك</p>
              <p className="mt-1 text-sm text-muted">جرّب كلمة أخرى أو تواصل مع فريق الدعم مباشرة.</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                عرض جميع الأسئلة
              </Button>
            </div>
          )}
        </section>

        <aside aria-label="مؤشرات الثقة والموارد" className="space-y-6">
          {sidebar}
        </aside>
      </div>
    </>
  );
}

function CategoryTab({
  active,
  count,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  count: number;
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-11 shrink-0 items-center gap-2.5 rounded-xl px-4 text-sm font-medium whitespace-nowrap transition-colors [&>svg]:size-4",
        active ? "bg-navy-800 font-semibold text-white" : "bg-subtle text-body hover:bg-line",
      )}
    >
      {icon}
      {children}
      <span
        className={cn(
          "grid min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold tabular-nums",
          active ? "bg-white/15 text-white" : "bg-surface text-muted",
        )}
      >
        {count}
      </span>
    </button>
  );
}

# FixIt Aswan — مين يصلحها؟ • أسوان

Arabic-first (RTL) web platform connecting Aswan residents with verified repair technicians and workshops.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

> The Arabic font (IBM Plex Sans Arabic) is loaded with `next/font/google`, so the first build needs internet access to `fonts.googleapis.com`.
> To switch to **Cairo**, change the import and call in `src/app/layout.tsx`. The CSS variable `--font-arabic` stays the same.

## Phase 1 scope (this release)

| Route | What it contains |
| --- | --- |
| `/` | Hero (trust badge, dual CTAs, 3 stats, photo card with a floating trust badge, quick-category rail) · 8-card service grid · "كيف تعمل المنصة؟" · "ليه تختار FixIt Aswan؟" · Aswan coverage (interactive map synced with 6 district cards) · transparent pricing table · navy CTA banner |
| `/services` | Header + stats · pricing notice · search / district / sort filters · category pills · service cards · AI-diagnosis, coverage and support sidebar · quality journey. Supports `?category=phones` deep links |
| `/services/[slug]` | Breadcrumbs · photo hero + specs strip · common issues · selectable repair options · safety tips · pricing factors · FAQ accordion · standards banner · sticky quote card + testimonial. All 8 services are pre-rendered |

Shared on every page: `Navbar` (with active state, EN/عربي toggle as UI state only, and a mobile menu), `Footer`, and `FloatingAiHelper`.

Links to Phase 2–3 routes (`/request`, `/login`, `/track`, `/about`, `/contact`, `/faq`, `/ai-assistant`…) already exist in the UI. Until those pages are built, they show the custom `not-found` page.

## Project structure

```
src/
├─ app/                     # App Router pages (server components by default)
│  ├─ layout.tsx            # <html lang="ar" dir="rtl">, font, Navbar/Footer/AI helper
│  ├─ globals.css           # Design tokens (@theme) + base styles
│  ├─ page.tsx              # Home
│  ├─ not-found.tsx
│  └─ services/
│     ├─ page.tsx           # Catalog
│     └─ [slug]/page.tsx    # Service detail (generateStaticParams)
├─ components/
│  ├─ ui/                   # Atomic: Button, Badge, Card, SectionHeader, RatingPill,
│  │                        #         Accordion, IconTile, ImageSlot, Breadcrumbs, Icon
│  ├─ layout/               # Navbar, Footer, FloatingAiHelper, BrandMark
│  ├─ shared/               # AswanMap (used by Home + Services)
│  ├─ home/                 # Home sections
│  ├─ services/             # Catalog: ServicesExplorer (client container), ServiceCard, sidebar…
│  └─ service-detail/       # Detail sections, QuoteCard (client), RepairOptions (client)
├─ data/                    # Typed mock data: site/nav, home, districts, pricing,
│                           # services, serviceDetails, faqs, orderTracking
├─ lib/utils.ts             # cn(), formatEGP()
└─ types/index.ts           # Shared domain interfaces
```

### Conventions

- **Container / presentation split.** Only the components that need state are client components: `ServicesExplorer`, `CoverageSection`, `QuoteCard`, `RepairOptions`, `Accordion`, `Navbar` and `FloatingAiHelper`. Everything else renders on the server. Server-rendered pieces are passed into client containers as props (for example, the services sidebar).
- **Icons by key.** Data files reference icons by string (`icon: "smartphone"`), which keeps the data serializable. The registry lives in `components/ui/Icon.tsx`.
- **RTL-safe spacing.** Layouts use logical utilities (`ms-*`, `pe-*`, `start-*`, `end-*`, `text-start`). The only physical positions are the bottom-right AI launcher (as in the mockups) and map pins.
- **Accessibility.** Pages include a skip link, landmark labels, `aria-current` on nav and breadcrumbs, and `aria-pressed` on filter pills and map pins. The FAQ accordion follows the WAI-ARIA disclosure pattern, repair options use native radios, and every control has a visible focus ring. Reduced motion is respected.
- **Numbers.** Prices and metrics use `tabular-nums` and Western digits through `formatEGP()`.

## Design tokens

Tokens are defined in `src/app/globals.css` under `@theme`. Use them as normal Tailwind classes (`bg-navy-900`, `text-teal-600`, `border-line`, `shadow-card`…).

| Token | Value | Use |
| --- | --- | --- |
| `canvas` / `canvas-alt` | `#F7FAF9` / `#F1F5F3` | Page background / alternating bands |
| `surface` | `#FFFFFF` | Cards |
| `line` | `#E2ECE9` | Borders |
| `mint-100` / `mint-300` | `#E6F4F1` / `#A7E9DB` | Badges / active nav and secondary CTA |
| `teal-600` / `teal-700` | `#0F6E5C` / `#135D66` | Accents |
| `navy-800` / `navy-900` | `#0F2942` / `#0B2545` | Primary CTAs, banners, headings |

## Adding real photos

Every image is an `ImageSlot` with a fixed aspect ratio and a `data-slot` name. The placeholder shows that name, so you can find each slot in the browser.

1. Put the photo in `public/images/…`, for example `public/images/services/phones.jpg`.
2. Add `src` to the matching entry in `src/data`:

```ts
image: { slot: "service-phones", alt: "…", src: "/images/services/phones.jpg" },
```

The layout stays the same size, so nothing shifts. The slots are:

- Home: `home-hero`
- Services: `service-phones`, `service-laptops`, `service-fridges`, `service-washers`, `service-ac`, `service-tv`, `service-electrical`, `service-small-appliances`
- Service detail: `detail-<service>-hero`

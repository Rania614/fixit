import Link from "next/link";
import { BadgeCheck, CirclePlus, Compass, ShieldCheck } from "lucide-react";
import { heroQuickRail, heroStats } from "@/data/home";
import { ctaLinks } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Home hero: copy + CTAs + stats (start side) · photo card + quick-category rail (end side). */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-canvas-alt">
      {/* Soft decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-[-10%] size-[36rem] rounded-full bg-mint-100 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        {/* ---- Copy ---- */}
        <div>
          <Badge size="md" icon={<BadgeCheck aria-hidden="true" className="size-4" />}>
            المنصة الأولى المعتمدة للصيانة في أسوان
          </Badge>

          <h1
            id="hero-title"
            className="mt-6 text-[2rem] leading-[1.25] font-bold sm:text-5xl sm:leading-[1.2]"
          >
            جهازك يستحق التصليح الصح
          </h1>
          <p className="mt-5 text-lg leading-8 font-medium text-teal-700 sm:text-xl">
            جهازك محتاج يتصلح؟ إحنا نساعدك تلاقي الفني المناسب في أسوان بسهولة ومن غير حيرة.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
            صف مشكلتك، استكشف خدمات الإصلاح، وتواصل مع أفضل الفنيين وورش الصيانة المعتمدة في أسوان
            بأسعار شفافة وبضمان حقيقي يحميك.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={ctaLinks.request}
              size="lg"
              icon={<CirclePlus aria-hidden="true" className="size-5" />}
            >
              طلب تصليح الآن
            </ButtonLink>
            <ButtonLink
              href={ctaLinks.services}
              size="lg"
              variant="mint"
              icon={<Compass aria-hidden="true" className="size-5" />}
            >
              استكشف الخدمات
            </ButtonLink>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg sm:gap-4">
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse rounded-2xl border border-line bg-surface p-3 shadow-card sm:p-4"
              >
                <dt className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">{s.label}</dt>
                <dd className="text-lg font-bold text-ink tabular-nums sm:text-2xl" dir="ltr">
                  <span className="block text-end">{s.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---- Visual ---- */}
        <div className="relative lg:ps-6">
          <div className="relative ms-0 me-12 sm:me-16">
            <ImageSlot
              slot="home-hero"
              alt="فني FixIt مبتسم يسجّل بيانات الإصلاح بينما تتابع أسرة أسوانية الطلب على جهاز لوحي"
              aspect="aspect-[4/3]"
              sizes="(min-width: 1024px) 40vw, 90vw"
              priority
              className="rounded-[1.5rem] shadow-raised"
            >
              {/* Floating trust badge */}
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-surface/95 p-3 shadow-raised backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint-300 text-teal-700">
                  <ShieldCheck aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink">فحص دقيق وتقييم موثوق</p>
                  <p className="truncate text-xs text-muted">
                    كافة الفنيين يخضعون للتحقق الأمني والفني
                  </p>
                </div>
                <Badge tone="mint">معتمد</Badge>
              </div>
            </ImageSlot>
          </div>

          {/* Vertical quick-category rail (sits on the outer edge, overlapping the card) */}
          <nav
            aria-label="تصفح سريع حسب نوع الجهاز"
            className="absolute end-0 top-1/2 -translate-y-1/2"
          >
            <ul className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-1.5 shadow-raised">
              {heroQuickRail.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    title={item.label}
                    aria-label={item.label}
                    className="grid size-9 place-items-center rounded-xl text-navy-800 transition-colors hover:bg-mint-100 hover:text-teal-700 sm:size-10"
                  >
                    <Icon name={item.icon} className="size-[18px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

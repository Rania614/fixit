import { ArrowLeft } from "lucide-react";
import { ctaLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

/** Full-width navy call-to-action band at the bottom of the home page. */
export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy-700">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_100%_0%,rgb(127_217_198/0.18),transparent_60%),radial-gradient(50%_100%_at_0%_100%,rgb(11_37_69/0.8),transparent_70%)]"
      />
      <div className="container-page flex flex-col gap-8 py-14 sm:py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-2xl leading-snug font-bold text-white sm:text-4xl">
            عطل جهازك مش هيعطلك.. ابدأ طلبك الآن
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
            انضم لمئات العائلات وأصحاب الأعمال في أسوان الذين يعتمدون على FixIt لإصلاح أجهزتهم بكل
            أمان وضمان.
          </p>
        </div>
        <ButtonLink
          href={ctaLinks.request}
          variant="mint"
          size="lg"
          className="shrink-0 px-8"
          trailingIcon={<ArrowLeft aria-hidden="true" className="size-5" />}
        >
          ابدأ الآن
        </ButtonLink>
      </div>
    </section>
  );
}

import { Bot, Clock, Headset, MessageSquareText, MessagesSquare, PhoneCall } from "lucide-react";
import { routes, site } from "@/data/site";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { AskBotLink } from "@/components/shared/AskBotLink";
import { cn } from "@/lib/utils";

/** Dark navy "لم تجد إجابة وافية لاستفسارك الخاص؟" banner. */
export function SupportCtaBanner() {
  return (
    <section
      aria-labelledby="support-cta-title"
      className="relative isolate overflow-hidden rounded-[1.75rem] bg-navy-700 p-6 text-white shadow-raised sm:p-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_0%_100%,rgb(15_110_92/0.45),transparent_60%),radial-gradient(50%_100%_at_100%_0%,rgb(11_37_69/0.8),transparent_70%)]"
      />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">
            <Headset aria-hidden="true" className="size-3.5" />
            دعم فني بشري وذكي <span className="tabular-nums">24/7</span>
          </span>
          <h2 id="support-cta-title" className="mt-4 text-2xl leading-snug font-bold text-white sm:text-4xl">
            لم تجد إجابة وافية لاستفسارك الخاص؟
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/75 sm:text-base">
            مستشارو الدعم الفني وأدوات الذكاء الاصطناعي جاهزون لمساعدتك فوراً في فحص الأعطال عبر رسائل الواتساب أو
            المكالمة المباشرة في أي مكان بأسوان.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            <li>
              <a href={`tel:${site.hotlineTel}`} className="inline-flex items-center gap-2 hover:text-mint-300">
                <PhoneCall aria-hidden="true" className="size-4 text-mint-300" />
                <span dir="ltr">{site.hotline}</span>
              </a>
            </li>
            <li>
              <a
                href={site.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-mint-300"
              >
                <MessageSquareText aria-hidden="true" className="size-4 text-mint-300" />
                واتساب الصيانة السريعة
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock aria-hidden="true" className="size-4 text-mint-300" />
              الاستجابة خلال أقل من 15 دقيقة
            </li>
          </ul>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 lg:w-80">
          <AskBotLink className={cn(buttonClasses({ size: "lg" }), "bg-teal-600 shadow-none hover:bg-teal-500")}>
            <Bot aria-hidden="true" className="size-5" />
            تشخيص العطل مع مساعد FixIt
          </AskBotLink>
          <ButtonLink
            href={routes.contact}
            size="lg"
            variant="outline"
            className="border-transparent text-navy-800"
            icon={<MessagesSquare aria-hidden="true" className="size-5" />}
          >
            تحدث مع خدمة العملاء
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

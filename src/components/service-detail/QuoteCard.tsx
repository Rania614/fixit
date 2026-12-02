"use client";

import { useId, useState } from "react";
import { Bot, ChevronDown, Headset, Lock, Wrench } from "lucide-react";
import { districts } from "@/data/districts";
import { ctaLinks, site } from "@/data/site";
import { formatEGP } from "@/lib/utils";
import type { Service, ServiceDetail } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { AskBotLink } from "@/components/shared/AskBotLink";
import { Icon } from "@/components/ui/Icon";

/**
 * Sticky booking / quote card.
 * Phase 1: collects device + district selection and forwards them to the
 * request flow as query params (the full request form is Phase 2).
 */
export function QuoteCard({ service, detail }: { service: Service; detail: ServiceDetail }) {
  const { quote } = detail;
  const [device, setDevice] = useState(quote.deviceOptions[0]);
  const [district, setDistrict] = useState(districts[0].id);
  const deviceId = useId();
  const districtId = useId();

  const requestHref = {
    pathname: ctaLinks.request,
    query: { service: service.slug, device, district },
  };

  return (
    <section
      aria-labelledby="quote-title"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-raised sm:p-6"
    >
      {/* Price */}
      <div className="flex items-start justify-between gap-3 border-b border-line pb-5">
        <div>
          <h2 id="quote-title" className="text-xs font-medium text-muted">
            السعر الاسترشادي للخدمة
          </h2>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-xs text-muted">يبدأ من</span>
            <span className="text-3xl font-bold text-ink tabular-nums">
              {formatEGP(quote.priceFrom).replace(" ج.م", "")}
            </span>
            <span className="text-sm font-semibold text-navy-800">ج.م</span>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge>تسعير معتمد</Badge>
          <span className="text-[11px] text-muted">{quote.priceNote}</span>
        </div>
      </div>

      {/* Guarantees */}
      <ul className="space-y-4 py-5">
        {quote.guarantees.map((g) => (
          <li key={g.title} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint-300/70 text-teal-700">
              <Icon name={g.icon} className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-muted">{g.description}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Selection */}
      <div className="space-y-4 rounded-2xl bg-canvas-alt p-4">
        <Select
          id={deviceId}
          label={quote.deviceFieldLabel}
          value={device}
          onChange={setDevice}
          options={quote.deviceOptions.map((o) => ({ value: o, label: o }))}
        />
        <Select
          id={districtId}
          label="المنطقة في أسوان"
          value={district}
          onChange={setDistrict}
          options={districts.map((d) => ({ value: d.id, label: `${d.name} (${d.areas.split("،")[0]})` }))}
        />
      </div>

      {/* Actions */}
      <div className="mt-5 space-y-3">
        <ButtonLink href={requestHref} fullWidth size="lg" icon={<Wrench aria-hidden="true" className="size-4" />}>
          طلب تصليح هذه الخدمة الآن
        </ButtonLink>
        <AskBotLink
          question={`عندي مشكلة في ${service.shortTitle} (${device}) — محتاج تشخيص مبدئي`}
          className={buttonClasses({ variant: "mint", size: "lg", fullWidth: true })}
        >
          <Bot aria-hidden="true" className="size-4" />
          استشارة FixIt AI الفورية للعطل
        </AskBotLink>
        <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-muted">
          <Lock aria-hidden="true" className="size-3.5" />
          الدفع يتم بعد الاستلام والمعاينة بنجاح
        </p>
      </div>

      {/* Support */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-subtle text-navy-800">
            <Headset aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="text-xs text-muted">دعم عملاء أسوان المباشر</p>
            <a
              href={`tel:${site.supportPhone.replace(/\s/g, "")}`}
              dir="ltr"
              className="block text-sm font-bold text-navy-800 tabular-nums hover:text-teal-600"
            >
              {site.supportPhone}
            </a>
          </div>
        </div>
        <ButtonLink href="/contact?channel=whatsapp" variant="subtle" size="sm">
          محادثة واتساب
        </ButtonLink>
      </div>
    </section>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-line bg-surface ps-4 pe-10 text-sm text-ink focus:border-teal-600 focus:outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}

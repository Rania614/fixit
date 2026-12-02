"use client";

import { useState } from "react";
import { BadgeCheck, Printer, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TrackedOrder } from "@/types";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Status pill + actions, 3 info tiles and the field inspection attachments. */
export function OrderOverview({ order }: { order: TrackedOrder }) {
  const [delayReported, setDelayReported] = useState(false);
  const done = order.state === "completed";

  const tiles: { label: string; value: string; note: string; icon: IconName; noteTone?: "teal" }[] = [
    { label: "الجهاز والموديل", value: order.device.name, note: order.device.issue, icon: order.device.icon },
    { label: "الموقع الجغرافي والمركز", value: order.location.area, note: order.location.address, icon: "map-pin" },
    { label: "الجدول الزمني المقدر", value: order.schedule.value, note: order.schedule.note, icon: "clock", noteTone: "teal" },
  ];

  return (
    <section
      aria-labelledby="order-stage"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <p
            id="order-stage"
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold",
              done ? "bg-teal-600 text-white" : "bg-mint-300 text-teal-700",
            )}
          >
            <span aria-hidden="true" className={cn("size-2 rounded-full", done ? "bg-white" : "animate-pulse bg-teal-700")} />
            {order.stageLabel}
          </p>
          <p className="text-xs text-muted">
            آخر تحديث: <span className="tabular-nums">{order.lastUpdate}</span>
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-subtle px-4 text-sm font-medium text-body transition-colors hover:bg-line"
          >
            <Printer aria-hidden="true" className="size-4" />
            إيصال الفحص
          </button>
          <button
            type="button"
            disabled={done || delayReported}
            onClick={() => setDelayReported(true)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-danger-50 px-4 text-sm font-medium text-danger-600 transition-colors hover:bg-danger-50/70 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <TriangleAlert aria-hidden="true" className="size-4" />
            {delayReported ? "تم الإبلاغ" : "إبلاغ عن تأخير"}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {delayReported && (
          <p className="mt-4 rounded-xl bg-danger-50 px-4 py-3 text-sm text-danger-600">
            تم إبلاغ مشرف الجودة بمنطقة {order.location.area} وسيتواصل معك خلال 10 دقائق مع تعويض تأخير إن وُجد.
          </p>
        )}
      </div>

      <dl className="mt-6 grid gap-4 md:grid-cols-3">
        {tiles.map((t) => (
          <div key={t.label} className="flex flex-col rounded-2xl bg-canvas-alt p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-xs text-muted">{t.label}</dt>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-navy-800 shadow-card">
                <Icon name={t.icon} className="size-5" />
              </span>
            </div>
            <dd className="mt-3 text-lg leading-snug font-bold text-ink tabular-nums sm:text-xl">{t.value}</dd>
            <dd className={cn("mt-1 text-xs tabular-nums", t.noteTone === "teal" ? "text-teal-700" : "text-muted")}>
              {t.note}
            </dd>
          </div>
        ))}
      </dl>

      {order.state !== "new" && (
        <>
          <h2 className="mt-7 mb-3 text-sm font-bold">توثيق الفحص الأولي (المرفقات الميدانية)</h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {order.attachments.map((a) => (
              <li key={a.slot}>
                <ImageSlot {...a} aspect="aspect-[4/3]" sizes="(min-width: 768px) 200px, 45vw" className="rounded-xl">
                  <span className="absolute end-2 bottom-2 rounded-md bg-navy-900/85 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {a.caption}
                  </span>
                </ImageSlot>
              </li>
            ))}
            <li className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl bg-subtle text-center">
              <BadgeCheck aria-hidden="true" className="size-6 text-teal-600" />
              <p className="mt-2 text-sm font-bold text-ink">فحص معتمد</p>
              <p className="text-[11px] text-muted tabular-nums">تقرير فني رقم #{order.reportNumber}</p>
            </li>
          </ul>
        </>
      )}
    </section>
  );
}

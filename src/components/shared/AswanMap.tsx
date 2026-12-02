"use client";

import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { District } from "@/types";

interface AswanMapProps {
  districts: District[];
  selectedId?: District["id"] | null;
  onSelect?: (id: District["id"]) => void;
  /** Compact = small sidebar widget: no labels, not interactive. */
  compact?: boolean;
  className?: string;
}

/**
 * Stylised (not geo-accurate) map of Aswan governorate: desert land, the Nile,
 * its green agricultural banks and Lake Nasser to the south.
 * Pins are absolutely positioned using the % coordinates stored in the data,
 * and are real <button>s so the map is fully keyboard accessible.
 */
export function AswanMap({ districts, selectedId, onSelect, compact, className }: AswanMapProps) {
  const interactive = Boolean(onSelect) && !compact;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-[#d5dcd8]",
        compact ? "rounded-xl" : "rounded-[var(--radius-card)]",
        className,
      )}
    >
      {/* ---- Terrain (decorative) ---- */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 size-full"
      >
        <defs>
          <linearGradient id="aswan-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e3e7e4" />
            <stop offset="100%" stopColor="#cfd6d2" />
          </linearGradient>
          <linearGradient id="aswan-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8fc6e3" />
            <stop offset="100%" stopColor="#5fa8d3" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#aswan-land)" />
        {/* Desert contour lines */}
        {[18, 34, 52, 70].map((y) => (
          <path
            key={y}
            d={`M0 ${y} C 20 ${y - 4}, 35 ${y + 5}, 55 ${y} S 85 ${y - 6}, 100 ${y + 2}`}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* Green agricultural strip along the Nile */}
        <path
          d="M 60 0 C 57 14, 66 24, 59 38 S 47 58, 52 68 S 42 80, 45 88"
          fill="none"
          stroke="#a9dcc9"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.9"
          vectorEffect="non-scaling-stroke"
        />
        {/* The Nile */}
        <path
          d="M 60 0 C 57 14, 66 24, 59 38 S 47 58, 52 68 S 42 80, 45 88"
          fill="none"
          stroke="url(#aswan-water)"
          strokeWidth="6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Lake Nasser */}
        <path
          d="M 18 100 C 22 92, 34 90, 42 86 C 48 84, 52 90, 60 89 C 70 88, 74 94, 82 92 C 88 91, 94 96, 100 95 L 100 100 Z"
          fill="url(#aswan-water)"
        />
        {/* Red Sea hint on the east edge */}
        <path d="M 92 10 C 97 25, 94 45, 100 60 L 100 0 L 90 0 Z" fill="#9fcde6" opacity="0.7" />
      </svg>

      {/* ---- Pins ---- */}
      <ul className="absolute inset-0" aria-label={compact ? undefined : "مناطق التغطية على الخريطة"}>
        {districts.map((d) => {
          const active = d.id === selectedId;
          const pinStyle = { left: `${d.pin.x}%`, top: `${d.pin.y}%` };

          if (compact) {
            return (
              <li
                key={d.id}
                aria-hidden="true"
                style={pinStyle}
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-600 ring-2 ring-white"
              />
            );
          }

          return (
            <li key={d.id} style={pinStyle} className="absolute -translate-x-1/2 -translate-y-full">
              <button
                type="button"
                disabled={!interactive}
                aria-pressed={interactive ? active : undefined}
                aria-label={`${d.name}${active ? " (محددة)" : ""}`}
                onClick={() => onSelect?.(d.id)}
                className="group flex flex-col items-center gap-1 disabled:cursor-default"
              >
                <span
                  className={cn(
                    "rounded-md px-2 py-1 text-[11px] font-bold whitespace-nowrap shadow-card transition-colors sm:text-xs",
                    active
                      ? "bg-mint-300 text-navy-900"
                      : "bg-navy-800 text-white group-hover:bg-navy-700",
                  )}
                >
                  {d.name}
                </span>
                <MapPin
                  aria-hidden="true"
                  className={cn(
                    "size-5 drop-shadow transition-transform",
                    active
                      ? "scale-125 fill-mint-300 text-teal-700"
                      : "fill-white text-teal-600 group-hover:scale-110",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

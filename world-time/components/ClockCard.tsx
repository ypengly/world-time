"use client";
import { Star, X } from "lucide-react";
import { Country, flagUrl } from "@/lib/countries";
import { Fmt, diffLabel, getClock, offsetMin, utcLabel } from "@/lib/time";

type Props = {
  c: Country; now: number; fmt: Fmt; active: boolean; fav: boolean;
  relTo?: Country; big?: boolean;
  onSelect: () => void; onFav: () => void; onRemove?: () => void;
};

export default function ClockCard({ c, now, fmt, active, fav, relTo, big, onSelect, onFav, onRemove }: Props) {
  const t = getClock(now, c.tz, fmt);
  const off = offsetMin(now, c.tz);
  return (
    <div
      onClick={onSelect}
      className={`group relative cursor-pointer rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
        active
          ? "border-indigo-400 bg-indigo-50 shadow-lg shadow-indigo-500/20 dark:bg-indigo-500/10"
          : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
      } ${big ? "sm:p-6" : ""}`}
    >
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={flagUrl(c.code)} alt={`${c.name} flag`} className="h-6 w-9 rounded object-cover shadow" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-semibold uppercase tracking-widest">{c.name}</div>
          <div className="truncate text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{c.city}</div>
        </div>
        <button
          aria-label="Favorite"
          onClick={(e) => { e.stopPropagation(); onFav(); }}
          className={fav ? "text-amber-400" : "text-slate-400 hover:text-amber-400"}
        >
          <Star size={16} fill={fav ? "currentColor" : "none"} />
        </button>
        {onRemove && (
          <button
            aria-label="Remove"
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            className="text-slate-400 hover:text-rose-500"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div className={`digits glow mt-3 font-digital font-bold ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
        {t.h}:{t.m}:{t.s}
        {t.period && <span className="ml-2 text-sm text-indigo-500 dark:text-indigo-300">{t.period}</span>}
      </div>
      <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t.weekday}, {t.date}</div>
      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {utcLabel(off)}
        {relTo && relTo.code !== c.code && ` · ${diffLabel(off, offsetMin(now, relTo.tz), relTo.name)}`}
      </div>
    </div>
  );
}

export type Fmt = 12 | 24;

const cache = new Map<string, Intl.DateTimeFormat>();
function fmtr(key: string, tz: string, o: Intl.DateTimeFormatOptions) {
  const k = key + "|" + tz;
  let f = cache.get(k);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o });
    cache.set(k, f);
  }
  return f;
}
const parts = (f: Intl.DateTimeFormat, d: Date) =>
  Object.fromEntries(f.formatToParts(d).map((p) => [p.type, p.value])) as Record<string, string>;

export function getClock(ms: number, tz: string, fmt: Fmt) {
  const d = new Date(ms);
  const t = parts(
    fmtr("t" + fmt, tz, {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hourCycle: fmt === 12 ? "h12" : "h23",
    }),
    d
  );
  const dt = parts(fmtr("d", tz, { weekday: "long", month: "long", day: "numeric" }), d);
  return {
    h: t.hour === "24" ? "00" : t.hour,
    m: t.minute,
    s: t.second,
    period: fmt === 12 ? t.dayPeriod ?? "" : "",
    weekday: dt.weekday,
    date: `${dt.month} ${dt.day}`,
  };
}

/** UTC offset in minutes for a zone at a given instant (DST-aware). */
export function offsetMin(ms: number, tz: string) {
  const n = parts(fmtr("o", tz, { timeZoneName: "longOffset" }), new Date(ms)).timeZoneName ?? "GMT";
  const m = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(n);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

export function utcLabel(min: number) {
  const sign = min < 0 ? "-" : "+";
  const a = Math.abs(min);
  const mm = a % 60;
  return `UTC${sign}${Math.floor(a / 60)}${mm ? ":" + String(mm).padStart(2, "0") : ""}`;
}

export function diffLabel(aMin: number, bMin: number, other: string) {
  const d = aMin - bMin;
  if (d === 0) return `Same time as ${other}`;
  const a = Math.abs(d);
  const txt = `${Math.floor(a / 60)}h${a % 60 ? ` ${a % 60}m` : ""}`;
  return `${txt} ${d > 0 ? "ahead of" : "behind"} ${other}`;
}

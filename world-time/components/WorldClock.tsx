"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Moon, Plus, Search, Sun } from "lucide-react";
import { BY_CODE, COUNTRIES, DEFAULT_EXTRAS, PRIORITY, flagUrl } from "@/lib/countries";
import { Fmt, diffLabel, getClock, offsetMin, utcLabel } from "@/lib/time";
import ClockCard from "./ClockCard";

const KEY = "worldtime:v1";

export default function WorldClock() {
  const [now, setNow] = useState<number | null>(null);
  const [fmt, setFmt] = useState<Fmt>(24);
  const [dark, setDark] = useState(true);
  const [sel, setSel] = useState("SE");
  const [extras, setExtras] = useState<string[]>(DEFAULT_EXTRAS);
  const [favs, setFavs] = useState<string[]>([]);
  const [open, setOpen] = useState(true);
  const [q, setQ] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (s.fmt) setFmt(s.fmt);
      if (typeof s.dark === "boolean") setDark(s.dark);
      if (s.sel && BY_CODE[s.sel]) setSel(s.sel);
      if (Array.isArray(s.extras)) setExtras(s.extras.filter((c: string) => BY_CODE[c] && !PRIORITY.includes(c)));
      if (Array.isArray(s.favs)) setFavs(s.favs);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ fmt, dark, sel, extras, favs }));
  }, [loaded, fmt, dark, sel, extras, favs]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(Date.now());
      t = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => clearTimeout(t);
  }, []);

  const sorted = useMemo(
    () => [...extras].sort((a, b) => Number(favs.includes(b)) - Number(favs.includes(a))),
    [extras, favs]
  );
  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    return COUNTRIES.filter(
      (c) => !PRIORITY.includes(c.code) && !extras.includes(c.code) &&
        (!s || c.name.toLowerCase().includes(s) || c.city.toLowerCase().includes(s))
    ).slice(0, 8);
  }, [q, extras]);

  if (now === null) return <div className="min-h-screen" />;

  const toggleFav = (c: string) => setFavs((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c]));
  const remove = (c: string) => {
    setExtras((e) => e.filter((x) => x !== c));
    if (sel === c) setSel("SE");
  };
  const add = (c: string) => { setExtras((e) => [...e, c]); setQ(""); setSel(c); };

  const cur = BY_CODE[sel];
  const t = getClock(now, cur.tz, fmt);
  const curOff = offsetMin(now, cur.tz);
  const refC = cur;
  const chip = (active: boolean) =>
    `flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
      active
        ? "border-indigo-400 bg-indigo-500 text-white"
        : "border-slate-300 hover:border-indigo-400 dark:border-white/15"
    }`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold tracking-tight">World Time <span className="text-indigo-500">· Live</span></h1>
        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-full border border-slate-300 text-sm dark:border-white/15">
            {([12, 24] as Fmt[]).map((f) => (
              <button key={f} onClick={() => setFmt(f)}
                className={`px-3 py-1.5 ${fmt === f ? "bg-indigo-500 text-white" : ""}`}>{f}h</button>
            ))}
          </div>
          <button aria-label="Toggle theme" onClick={() => setDark((d) => !d)}
            className="rounded-full border border-slate-300 p-2 dark:border-white/15">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <nav className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {[...PRIORITY, ...sorted.filter((c) => favs.includes(c))].map((c) => (
          <button key={c} onClick={() => setSel(c)} className={chip(sel === c)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={flagUrl(c)} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
            {BY_CODE[c].name}
          </button>
        ))}
        {!PRIORITY.includes(sel) && !favs.includes(sel) && (
          <button className={chip(true)}>{cur.name}</button>
        )}
      </nav>

      <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-gradient-to-br dark:from-indigo-500/15 dark:to-white/5 sm:p-10">
        <div className="flex items-center justify-center gap-3 text-sm uppercase tracking-widest text-slate-500 dark:text-slate-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={flagUrl(cur.code)} alt="" className="h-5 w-7 rounded object-cover" />
          {cur.name} · {cur.city}
        </div>
        <div className="digits glow mt-4 font-digital text-5xl font-bold sm:text-8xl">
          {t.h}:{t.m}:{t.s}
          {t.period && <span className="ml-3 text-2xl text-indigo-500 dark:text-indigo-300 sm:text-4xl">{t.period}</span>}
        </div>
        <div className="mt-4 text-lg">{t.weekday}, {t.date}</div>
        <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{cur.tz} · {utcLabel(curOff)}</div>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          {PRIORITY.filter((c) => c !== sel).map((c) => (
            <span key={c} className="rounded-full bg-slate-100 px-3 py-1 dark:bg-white/10">
              {diffLabel(curOff, offsetMin(now, BY_CODE[c].tz), BY_CODE[c].name)}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-3">
        {PRIORITY.map((c) => (
          <ClockCard key={c} big c={BY_CODE[c]} now={now} fmt={fmt} relTo={refC} active={sel === c}
            fav={favs.includes(c)} onSelect={() => setSel(c)} onFav={() => toggleFav(c)} />
        ))}
      </section>

      <section className="mt-8">
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 text-lg font-semibold">
          More countries <span className="text-sm font-normal text-slate-500">({extras.length})</span>
          <ChevronDown size={18} className={`transition ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <>
            <div className="relative mt-3 max-w-md">
              <Search size={16} className="absolute left-3 top-3 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a country or city to add…"
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-400 dark:border-white/15 dark:bg-white/5" />
              {q && (
                <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#141a30]">
                  {matches.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No matches</li>}
                  {matches.map((c) => (
                    <li key={c.code}>
                      <button onClick={() => add(c.code)}
                        className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-indigo-500/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={flagUrl(c.code)} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
                        {c.name} <span className="text-slate-500">· {c.city}</span>
                        <Plus size={14} className="ml-auto" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((c) => (
                <ClockCard key={c} c={BY_CODE[c]} now={now} fmt={fmt} relTo={refC} active={sel === c}
                  fav={favs.includes(c)} onSelect={() => setSel(c)} onFav={() => toggleFav(c)} onRemove={() => remove(c)} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

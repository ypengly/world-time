# World Time – Live Digital Clock

Next.js 14 · React · TypeScript · Tailwind · Lucide · Intl.DateTimeFormat

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

Deploy: push to GitHub and import in Vercel (no env vars, no paid APIs).

- Sweden, Pakistan, Cambodia are pinned (lib/countries.ts `PRIORITY`).
- All times come from `Intl.DateTimeFormat` with IANA zones (lib/time.ts); DST is automatic.
- Settings (format, theme, countries, favorites) persist in localStorage.
- Flags load from flagcdn.com (free) so they also render on Windows.

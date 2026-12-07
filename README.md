# 🌍 World Time — Live Digital Clock

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge)
![IANA TZ](https://img.shields.io/badge/Time_Zone-IANA-8B5CF6?style=for-the-badge)
![DST Auto](https://img.shields.io/badge/DST-Automatic-22C55E?style=for-the-badge)
![LocalStorage](https://img.shields.io/badge/Save-LocalStorage-FFA500?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**A live digital clock for the world — with your favorites pinned.**

*Sweden · Pakistan · Cambodia pinned by default*

[🚀 Setup](#-setup) • [✨ Features](#-features) • [🧠 How Time Works](#-how-time-works) • [🚢 Deploy](#-deploy) • [🏗️ Architecture](#️-architecture)

</div>

---

## 📖 Overview

**World Time** is a **live digital clock** that shows the current time in multiple countries — **with automatic daylight saving support**.

### Core Idea

> **Real time zones. Automatic DST. Zero hard-coded offsets.**
>
> **Every time comes from `Intl.DateTimeFormat` with IANA zones** — **the browser's time zone database does the math.**

### The Clock Flow

```mermaid
flowchart LR
    Start["🌍 Open the app"] --> Pinned["📌 Pinned countries<br/>Sweden · Pakistan · Cambodia"]
    Pinned --> Live["🕐 Live clocks<br/><em>Intl.DateTimeFormat</em>"]
    Live --> Settings["⚙️ Settings<br/>format · theme<br/>countries · favorites"]
    Settings --> Save["💾 Saved<br/>localStorage"]
    Save --> Live

    style Start fill:#61DAFB,color:#000
    style Pinned fill:#FFB454,color:#000
    style Live fill:#8B5CF6,color:#fff
    style Settings fill:#22C55E,color:#fff
    style Save fill:#FFA500,color:#000
```

---

## 🚀 Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

---

## ✨ Features

<div align="center">

| 📌 Pinned Countries | 🕐 Live Clocks |
|:---:|:---:|
| **Sweden · Pakistan · Cambodia** pinned by default in `lib/countries.ts` — `PRIORITY` | **Every time uses `Intl.DateTimeFormat` with IANA zones** — see `lib/time.ts` |
| **🌐 Automatic DST** | **⚙️ Settings** |
| **Daylight saving handled automatically** — **no manual offsets** | **Format · theme · countries · favorites** |
| **💾 Persistence** | **🏳️ Cross-Platform Flags** |
| **Settings persist in `localStorage`** | **Flags load from [flagcdn.com](https://flagcdn.com)** *(free)* — **so they also render on Windows** |

</div>

---

## 🧠 How Time Works

> **All times come from `Intl.DateTimeFormat` with IANA zones** *(`lib/time.ts`)*.
>
> **DST is automatic** — **the browser's time zone database does the math.**

### Why This Matters

<div align="center">

| Guarantee | Implementation |
|:---------:|---------------|
| **🌐 Real IANA zones** | **No hard-coded UTC offsets** |
| **⏰ Automatic DST** | **Daylight saving transitions handled by the browser** — **never manually computed** |
| **🏳️ Windows-compatible flags** | **Flag images load from `flagcdn.com`** — **so they render even on Windows, where emoji flags don't** |
| **💾 Local persistence** | **Format, theme, countries, and favorites survive a refresh** |

</div>

### The Time Pipeline

```mermaid
flowchart LR
    Country["🏳️ Country<br/>IANA zone"] --> Intl["🌐 Intl.DateTimeFormat<br/>IANA database"]
    Intl --> Time["✅ Correct local time<br/><em>DST applied automatically</em>"]
    Time --> UI["🖥️ Rendered in the UI"]

    style Country fill:#61DAFB,color:#000
    style Intl fill:#8B5CF6,color:#fff
    style Time fill:#22C55E,color:#fff
    style UI fill:#0f3460,color:#fff
```

---

## 🏗️ Architecture

### System Overview

```mermaid
flowchart TB
    subgraph APP["⚙️ Next.js 14 App"]
        Pages["Pages"]
        Components["Components<br/><em>Lucide icons</em>"]
    end

    subgraph LIB["📚 Lib"]
        Countries["lib/countries.ts<br/><em>country data · PRIORITY</em>"]
        Time["lib/time.ts<br/><em>Intl.DateTimeFormat<br/>IANA zones</em>"]
    end

    subgraph STYLE["🎨 Styling"]
        Tailwind["Tailwind CSS"]
    end

    subgraph STATE["💾 Persistence"]
        LS[("localStorage<br/>format · theme<br/>countries · favorites")]
    end

    subgraph FLAGS["🏳️ External"]
        FlagCDN["flagcdn.com<br/><em>free · renders on Windows</em>"]
    end

    APP --> LIB
    APP --> STYLE
    APP --> STATE
    APP --> FLAGS

    style APP fill:#000,color:#fff
    style LIB fill:#8B5CF6,color:#fff
    style STYLE fill:#22C55E,color:#fff
    style STATE fill:#FFA500,color:#000
    style FLAGS fill:#61DAFB,color:#000
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🌐 Real time zones** | **`Intl.DateTimeFormat` with IANA zones** — **never hard-coded offsets** |
| **⏰ DST is automatic** | **The browser's time zone database** — **no manual DST computation** |
| **📌 Pinned for relevance** | **Sweden, Pakistan, and Cambodia** pinned by default in `PRIORITY` |
| **⚙️ User-controlled** | **Format, theme, countries, and favorites** all configurable |
| **💾 Persisted locally** | **Settings survive a refresh** — **no account required** |
| **🏳️ Windows-friendly flags** | **`flagcdn.com`** — **because emoji flags don't render on Windows** |
| **🚀 Deploy anywhere static** | **No env vars · no paid APIs · Vercel-ready** |

</div>

---

## 🚢 Deploy

### Steps

1. **Push to GitHub**
2. **Import in Vercel**

> ✅ **No environment variables. No paid APIs.**

---

## 🗺️ Roadmap

### ✅ Current

- [x] Next.js 14 App Router foundation
- [x] React 18 + TypeScript + Tailwind CSS
- [x] Lucide icons
- [x] **Live digital clocks** using `Intl.DateTimeFormat` with IANA zones
- [x] **Automatic DST handling** — no manual offsets
- [x] **Pinned countries** — Sweden, Pakistan, and Cambodia by default in `lib/countries.ts` `PRIORITY`
- [x] **Settings** — format, theme, countries, and favorites
- [x] **Persistence** — settings saved in `localStorage`
- [x] **Cross-platform flags** — loaded from `flagcdn.com` so they render on Windows
- [x] **Deployable to Vercel** with no env vars and no paid APIs

### 🔜 Future Ideas

- [ ] **Search for any country** — beyond the pinned and configured set
- [ ] **Time zone converter** — convert between any two cities
- [ ] **Meeting planner** — find overlapping working hours
- [ ] **12/24-hour switch** — already available via settings, could be surfaced more prominently
- [ ] **Sunrise and sunset** — for each pinned city
- [ ] **DST change notifications** — when a pinned city transitions
- [ ] **Additional languages** — bilingual UI
- [ ] **PWA support** — install and use offline
- [ ] **Custom themes** — beyond the current light/dark options
- [ ] **Shareable configurations** — encode your pinned countries in a URL

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Never hard-code a UTC offset** — always use `Intl.DateTimeFormat` with IANA zones
3. **Never manually compute DST** — let the browser's time zone database handle it
4. **Keep flags loading from `flagcdn.com`** — Windows compatibility depends on it
5. **Preserve `localStorage` compatibility** without a migration path
6. **Keep pinned countries editable in `lib/countries.ts`** — the `PRIORITY` list is the source of truth
7. **Keep it deployable with no env vars and no paid APIs**
8. **Test on Chrome, Edge, Firefox, and Safari** — including Windows, where emoji flags don't render
9. Submit a Pull Request

### Guidelines

- **Never add a required backend**
- **Never ship a hard-coded offset**
- **Never break the `Intl`-based time calculation**
- **Never remove the flag fallback** — Windows users depend on it
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **The IANA time zone database** — for keeping the world's clocks honest
- **The `Intl` API** — for making time zone math approachable in the browser
- **`flagcdn.com`** — for flags that render everywhere, even on Windows
- **Every meeting that ever started an hour late because of a DST mistake** — this one's for you

---

<div align="center">

### 🌍 LIVE. PINNED. AUTOMATIC.

**A live digital clock for the world — with your favorites pinned.**

**Real IANA time zones. Automatic DST. No hard-coded offsets.**

<br>

> 📌 **Sweden, Pakistan, and Cambodia — pinned by default.**

<br>

⭐ If World Time kept you on schedule, consider giving it a star.

<br>

[⬆ Back to Top](#-world-time--live-digital-clock)

</div>

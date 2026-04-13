# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with Turbopack
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Project Overview

**IMI Student Trading Lab** — an educational paper-trading platform for the Improve ME Institute, targeting Grade 8 students learning financial literacy. The design reference is `improve_me_institute_trading_app.html` in the root.

## Architecture

This is a **Next.js 15 App Router** app, but it operates as a client-side SPA — there are no API routes, no server actions, and no backend. All data is hardcoded in component files.

### State & Routing

Navigation is handled entirely via `useState` in `app/page.tsx` (the shell component), not via URL routing:

- `view`: `"student" | "teacher"` — toggles between student and teacher mode
- `page`: `"dashboard" | "lessons" | "trading" | "progress" | "teacher"` — controls which page renders

The shell passes state down as props and receives callback handlers back up. There is no global state manager (no Context, no Redux).

```
app/page.tsx (state hub)
  → Topbar   — view toggle (Student/Teacher)
  → Sidebar  — page navigation (per view)
  → components/pages/*  — rendered conditionally based on `page` state
```

### Component structure

- `app/page.tsx` — shell: owns all navigation state, renders the layout and active page
- `components/Topbar.tsx` — header with view switcher
- `components/Sidebar.tsx` — sidebar nav; sections vary by view (`LEARN`/`TRADE` for student, `TEACHER` for teacher)
- `components/pages/DashboardPage.tsx` — XP stats, continue learning, activity feed
- `components/pages/LessonsPage.tsx` — filterable lessons grid (difficulty/topic pills)
- `components/pages/TradingPage.tsx` — paper trading UI (market watch, portfolio, order form)
- `components/pages/ProgressPage.tsx` — SVG progress rings, topic mastery bars, badges
- `components/pages/TeacherPage.tsx` — class stats and student performance table

### Styling

- **Tailwind CSS** for utilities; custom design tokens in `tailwind.config.ts`
- **CSS custom properties** defined in `app/globals.css` under `:root` — use these for colors rather than hardcoding hex values
- **Custom CSS classes** (`.card`, `.topbar`, `.sidebar`, etc.) also live in `globals.css` (~1000 lines)
- **Fonts**: Sora (headings) and DM Sans (body), loaded via `next/font/google` in `app/layout.tsx`

Key color tokens:
| Token | Value | Use |
|-------|-------|-----|
| `--navy` | `#0D1B2E` | Dark backgrounds |
| `--teal` | `#1DBFA0` | Primary accent |
| `--gold` | `#D4A843` | XP/achievement highlights |
| `--bg` | `#F7F9FC` | Page background |

### Path alias

`@/` maps to the project root (configured in `tsconfig.json`).

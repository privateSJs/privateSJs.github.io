# Personal Site Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the one-page CV-like v1 into a multi-page personal showcase with a canvas PCB start screen and animated page transitions.

**Architecture:** TanStack Router file routes, one route per page, with `defaultViewTransition` for page transitions. The PCB animation is split into a pure, tested geometry module and a thin canvas component. All copy lives in `src/locales/{en,pl}/translation.json`; structural data (projects, jobs, photos) lives in `src/content/`.

**Tech Stack:** Vite 8, React 19 + React Compiler, TypeScript strict, TanStack Router, Tailwind 4, motion, i18next, zod, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-10-personal-site-redesign-design.md`

## Global Constraints

- Every user-facing string comes from the locale files; PL and EN keep identical keys (`src/locales/locales.test.ts`).
- Copy follows `agent-kit:plain-writing`; no invented biographical facts beyond the spec.
- AI appears only in the "After hours → AI" block and as one mention on About. Not a site theme.
- Colors only from `@theme` tokens in `src/app/styles.css`.
- `prefers-reduced-motion`: no moving PCB, no slide transitions.
- Routes: `/`, `/about`, `/after-hours`, `/portfolio`, `/contact`, `/lab/3d` (spike, not in nav).

## Review Focus

- Deep link to `/after-hours` on GitHub Pages must load, not 404 → `dist/404.html` equals `dist/index.html` (Task 1).
- Phone width 390 px: no horizontal scroll; menu reachable (Task 1, checked with Playwright in Task 8).
- PCB canvas on resize / high-DPI: traces regenerate to fill the new size, no blur (Task 2).
- Switching language on any page keeps the current route (Task 1).
- Tab hidden: PCB animation loop stops (Task 2).

---

### Task 1: Shell – routes, navigation, page transitions

**Files:**

- Modify: `src/main.tsx` (router `defaultViewTransition: true`, `scrollRestoration: true`)
- Modify: `src/routes/__root.tsx`, `src/components/layout/Header.tsx`, `src/app/styles.css` (view-transition CSS)
- Create: `src/components/layout/MobileMenu.tsx`, `src/content/navigation.ts`
- Create: `src/routes/{about,after-hours,portfolio,contact}.tsx`
- Create: `scripts/copy-404.mjs`; `package.json` `build` runs it after `vite build`
- Delete: one-page sections that move into pages (hero, ai-workflow)
- Test: `src/components/layout/Header.test.tsx`

**Interfaces:**

- Produces: `NAV_ITEMS: { to: "/" | "/about" | "/after-hours" | "/portfolio" | "/contact"; labelKey: NavKey }[]` in `src/content/navigation.ts`.

- [ ] Test: Header renders one link per `NAV_ITEMS` entry with the right `href`; active link has `aria-current="page"`.
- [ ] Implement Header with TanStack `<Link>`, MobileMenu (full-screen, animated, closes on navigation and Escape).
- [ ] `pnpm build` → `dist/404.html` exists and equals `dist/index.html`.
- [ ] Commit `feat(layout): multi-page shell with view transitions`.

### Task 2: PCB animation

**Files:**

- Create: `src/features/pcb/board.ts` (pure geometry), `src/features/pcb/board.test.ts`
- Create: `src/features/pcb/components/PcbCanvas.tsx`
- Create: `src/features/pcb/index.ts`

**Interfaces:**

- Produces: `generateBoard(options: { width: number; height: number; seed: number; grid: number }): Board`; `type Board = { traces: Trace[] }`; `type Trace = { points: Point[]; length: number; accent: "signal" | "human" }`; `pointAlong(trace: Trace, progress: number): Point`; `<PcbCanvas className?: string />`.

- [ ] Tests: same seed → identical board; every point inside `[0,width]×[0,height]`; every segment is horizontal, vertical or 45°; `pointAlong(trace, 0)` is the first point and `pointAlong(trace, 1)` the last.
- [ ] Implement `board.ts`: walk from random grid points in 2–5 segments of orthogonal / 45° steps, snapped to `grid`, clamped to bounds, ~1 trace per 9000 px².
- [ ] Implement `PcbCanvas`: DPR-aware canvas, regenerates on `ResizeObserver`; draws traces + pads; pulses travel along traces; traces within 140 px of the pointer brighten; click / tap spawns 6 pulses from the nearest pad; static frame under reduced motion; loop stops on `visibilitychange` hidden.
- [ ] Commit `feat(pcb): canvas PCB animation`.

### Task 3: Start page

**Files:** Modify `src/routes/index.tsx`; create `src/features/start/components/Start.tsx`, `src/features/start/index.ts`.

- [ ] Full-height `PcbCanvas` behind: greeting "Hi, I'm Jarek", role line, refreshed motto, buttons to `/after-hours` and `/contact`. Text staggered in with `motion`.
- [ ] Commit `feat(start): start page with PCB background`.

### Task 4: About page

**Files:** Create `src/features/about/components/{About,PhotoSlideshow}.tsx`; `src/content/photos.ts`; copy old-site photos into `public/photos/` (resized to ≤ 1600 px, JPEG/WebP).

- [ ] Test: `PhotoSlideshow` shows the first photo and moves to the next on "next" click.
- [ ] Story from the spec (technical school → PK → PLCs/robots → railway → Somfy validation → Automation Engineer at Somfy, helping the lab with an AI test-writing agent and the test framework). Slideshow auto-advances every 4 s, pauses on hover, has prev/next buttons.
- [ ] Commit `feat(about): story and photo slideshow`.

### Task 5: After hours page

**Files:** Create `src/features/after-hours/components/{AfterHours,Football,Workshop,AiInterest}.tsx`; modify `src/content/projects.ts` (workshop list from the spec, description optional).

- [ ] Football: MKS Radymno, Somfy business league, NAFL six-a-side, indoor football. Workshop: cards with title + status, description only if present, hover tilt. AI: meetups, films, podcasts, belief it will change the world.
- [ ] Commit `feat(after-hours): football, workshop and AI`.

### Task 6: Portfolio page

**Files:** Move experience/skills into `src/features/portfolio/components/{Portfolio,Timeline}.tsx`.

- [ ] Jobs (Somfy Automation Engineer now; Somfy validation 2025; E-Shield; ACARS) + education + certificates + toolbox. Timeline line draws with scroll (`useScroll` + `scaleY`).
- [ ] Commit `feat(portfolio): animated timeline`.

### Task 7: Contact page

- [ ] Move existing Contact section to `/contact` unchanged (tests stay green).
- [ ] Commit `refactor(contact): own page`.

### Task 8: Copy, quality gates, visual check

- [ ] Rewrite both locale files for the new pages; parity test green.
- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` all pass.
- [ ] Playwright screenshots desktop 1440 and iPhone 13 for every page; `scrollWidth === innerWidth` on each.

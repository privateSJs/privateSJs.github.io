# Personal site redesign – design

Date: 2026-12-10 · Status: waiting for approval

## Why

The first version read like a CV with an AI theme on top. Jarek rated it 5/10. He wants a site **about him**: a showcase with strong visual effects, where what he does after work matters most. Work history is still there, but it's one section, not the whole page.

Success: someone opens the site, plays with the start screen, clicks around, and leaves knowing who Jarek is – an automation engineer who loves electrics, electronics, programming and football – and wanting to work with him.

## Goals

- Personal first: hobbies, sport, workshop projects, his dog Milo.
- Lots of smooth transitions and at least one "wow" moment (the start screen).
- His own voice: plain, warm, confident. Not slangy like the 2025 site, not formal like the CV.
- Adding a new workshop project takes one line of data. Description can come later.
- PL / EN, works well on a phone.

## Non-goals

- No blog or CMS for now.
- No 3D in the main site (see the 3D test page below).
- No detailed testing know-how – he's not focusing on that now.

## Anti-goals (would make it a failure even if it works)

- Reads like a CV or a skills list.
- AI as the theme of the site. AI is one of his interests and a tool that speeds up his work – nothing more.
- Invented personal facts. Everything biographical comes from Jarek.
- Heavy and slow on a phone.

## Constraints

- Stack from `agent-kit:react-frontend`: Vite, React 19 + React Compiler, TS strict, pnpm, TanStack Router, Tailwind 4 tokens, i18next, zod, oxlint/oxfmt, Vitest, Playwright.
- Hosted on GitHub Pages at `https://privatesjs.github.io/` (repo `privateSJs.github.io`).
- Email and phone stay hidden. Contact goes through the Web3Forms form.
- Respect `prefers-reduced-motion`.

## Approaches considered

|                | Approach                                                                                     | Trade-off                                                                          |
| -------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **A – chosen** | Separate pages with animated transitions + a custom canvas "PCB" animation on the start page | Light and fast; the PCB animation is custom code (also a nice piece to learn from) |
| B              | One long page with scroll effects                                                            | Impressive, but it's the "scrolling CV" shape we're moving away from               |
| C              | 3D scene (Three.js)                                                                          | Biggest wow, but heavy on phones and a lot of work before content shows up         |

Jarek picked **A**, and asked to also see **C** on a separate test page to compare.

## Design

### Pages

| Path           | Page        | Content                                                                                                                                                                                                                                                                                                                   |
| -------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | Start       | Full-screen PCB animation. "Hi, I'm Jarek", one line on who he is, his motto (laziness → problem → opportunity → automation). Buttons to _After hours_ and _Contact_.                                                                                                                                                     |
| `/about`       | About me    | Short story: technical school (telecom, Przemyśl) → Automation & Robotics at Cracow University of Technology → PLCs and robots → railway → validation at Somfy → back to automation on production. Photo slideshow with Milo.                                                                                             |
| `/after-hours` | After hours | **The main page.** Three blocks: **Football** (MKS Radymno, Somfy business league, NAFL six-a-side, indoor), **Workshop** (project cards: title + status, description optional), **AI** (community meetups, films, podcasts; he believes it will change the world and wants to be part of it; it speeds up his own work). |
| `/portfolio`   | Portfolio   | Animated timeline of jobs and education, certificates, toolbox.                                                                                                                                                                                                                                                           |
| `/contact`     | Contact     | The existing Web3Forms form + LinkedIn / GitHub.                                                                                                                                                                                                                                                                          |
| `/lab/3d`      | 3D test     | Throwaway spike for approach C. Not linked from the menu. Removed or promoted after the comparison.                                                                                                                                                                                                                       |

### Workshop projects at launch

| Project                                                                | Status      |
| ---------------------------------------------------------------------- | ----------- |
| Home Assistant – automating my home                                    | In progress |
| MCP server for TIA Portal (TIA Openness) – automating Siemens projects | Planned     |
| pytest framework for PLC code without hardware – faster commissioning  | Planned     |
| home-lab SDK                                                           | Planned     |
| Levitating lamp                                                        | Planned     |

Data lives in `src/content/projects.ts` (id, status, tags, optional links). Titles and optional descriptions live in the locale files.

### Motion

- **Page transitions:** the View Transitions API through TanStack Router (`defaultViewTransition`). Content cross-fades and slides; the header stays put.
- **Start screen:** a canvas with procedurally generated PCB traces (straight and 45° segments, pads, vias). Signal pulses travel along traces. Traces near the cursor light up. A click sends a burst of pulses from the nearest pad. On touch: a tap does the same. Reduced motion → one static frame. The animation pauses when the tab is hidden.
- **Inside pages:** staggered reveals on scroll (`motion`), subtle hover tilt on project cards, a timeline that draws itself as you scroll.

### Look

Dark, technical, warm. Keep the current tokens (graphite surfaces, teal "signal" accent, amber second accent). Inter for text, JetBrains Mono for labels. Photos get more space than in v1.

### Navigation

A header with the five pages and the PL/EN switch. On phones: a menu button that opens a full-screen animated menu.

### GitHub Pages routing

Client-side routes need a `404.html` that's a copy of `index.html`, so deep links like `/after-hours` work.

## Left to the builder

- Exact PCB generation algorithm and pulse speeds – tune until it looks good.
- Exact copy for each page, written with `agent-kit:plain-writing`, from the facts above. Jarek reviews it.
- Which old photos to reuse – from the list Jarek approves.

## Open questions for Jarek

See the conversation; answers get folded in here before the plan.

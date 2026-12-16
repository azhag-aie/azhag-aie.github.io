# Feature Inventory & Documentation

Comprehensive guide to every user-facing, developer, build, PWA, and AI-readiness feature in `azhag-aie.github.io`.

---

## 1. Routes & Pages (`app/`)

| Route | Source | Rendering | Purpose & Features |
| :--- | :--- | :--- | :--- |
| `/` | [app/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/page.tsx) | Static (SSG) | Hero section (`HeroSection`), quantified highlights (`AchievementHighlights`), power metrics (`StatsCard`), clickable `RecentWorkList`, `TestimonialsSection`, `ActivityGraph` (build-time GitHub events + `localStorage` cache), and Quick Actions. |
| `/about` | [app/about/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/about/page.tsx) | Static (SSG) | `Person` JSON-LD, professional experience timeline (`SafeHighlight`), categorized skills (`SKILLS_DATA`), `GitHubStats`, achievements, workshop participations, and certifications gallery. |
| `/projects` | [app/projects/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/projects/page.tsx) | Static (SSG) | Tag-filterable case study grid (`ProjectList`) backed by Velite `projects` collection. |
| `/projects/[slug]` | [app/projects/[slug]/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/projects/[slug]/page.tsx) | SSG (`generateStaticParams`) | Split cinematic layout (desktop sticky preview + Live Demo/Source buttons; mobile preview + link bar), `SoftwareSourceCode` JSON-LD, **Copy as Markdown** button, and Velite MDX body (`CustomMDX`). |
| `/blog` | [app/blog/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/blog/page.tsx) | Static (SSG) | `Blog` JSON-LD and searchable Bento archive (`PostList`). |
| `/blog/[slug]` | [app/blog/[slug]/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/blog/[slug]/page.tsx) | SSG (`generateStaticParams`) | `TechArticle` JSON-LD, scroll `ReadingProgress` bar, `BentoHeader`, `CustomMDX`, dynamic heading Table of Contents (`getMdxHeadings`), and tag-matched `RelatedPosts`. |
| `/tutorials` | [app/tutorials/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/tutorials/page.tsx) | Static (SSG) | `CollectionPage` + `TechArticle` JSON-LD and searchable `PostList`. |
| `/tutorials/[slug]` | [app/tutorials/[slug]/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/tutorials/[slug]/page.tsx) | SSG (`generateStaticParams`) | `TechArticle` JSON-LD, `ReadingProgress`, `BentoHeader`, `CustomMDX`, and linked Previous/Next tutorial navigation. |
| `/resume` | [app/resume/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/resume/page.tsx) | Static (SSG) | `Person` JSON-LD, [ResumeView](file:///f:/Projects/azhagu-swe.github.io/components/resume/resume-view.tsx) with **Copy as Markdown**, **Print / Save PDF** (`@media print` rules), `ResumeTimeline` (`SafeHighlight`), and `ResumeSkillMatrix`. Synced with `lex/resume.tex` and `content/resume.json`. |
| `/guestbook` | [app/guestbook/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/guestbook/page.tsx) | Static (SSG) | Lazy-loaded `@giscus/react` GitHub Discussions widget synced with `next-themes`. |
| `/contact` | [app/contact/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/contact/page.tsx) | Static (SSG) | Availability indicator, collaboration workflow steps, social cards, and anti-scraping `mailto:` form (`ContactForm`). |
| `/privacy` | [app/privacy/page.tsx](file:///f:/Projects/azhagu-swe.github.io/app/privacy/page.tsx) | Static (SSG) | Static-site privacy statement (no tracking cookies). |

---

## 2. Navigation, Command Palette & Theming
- **Responsive Shell ([components/layout/main-layout.tsx](file:///f:/Projects/azhagu-swe.github.io/components/layout/main-layout.tsx)):**
  - Skip-to-content accessibility link (`#main-content`), collapsible desktop `Sidebar` (persisted via `localStorage`), sticky `Navbar` with mobile `Sheet` drawer, `BottomNav` on mobile, `MouseGlow`, `ScrollToTopFab`, and `Footer`.
- **Lazy Command Palette (`Cmd+K` / `Ctrl+K`):**
  - [CommandMenuLoader](file:///f:/Projects/azhagu-swe.github.io/components/command-menu-loader.tsx) defers loading `cmdk` and `@radix-ui/react-dialog` ([CommandMenu](file:///f:/Projects/azhagu-swe.github.io/components/command-menu.tsx)) until triggered.
  - Receives slimmed `SearchIndexItem[]` (`slug` + `title` only) for blog posts and projects; supports page navigation, theme switching (`light`, `dark`, `abyss`, `paper`, `system`), and external social links.
- **4-Theme System (`next-themes` + `app/globals.css`):**
  - `light` (Pure Paper), `dark` (Emerald Cyber), `abyss` (Deep Space Blue with `SystemBoot` overlay), and `paper` (High-Contrast Ink).
  - `FaviconManager` swaps light/dark favicons dynamically.
  - `CRTFlicker` respects `prefers-reduced-motion` natively via `useSyncExternalStore` + `matchMedia` without `framer-motion`.
  - `useMatrixSound` synthesizes Web Audio API hover/click blips in `dark` mode.

---

## 3. Content Engine & MDX System
- **Velite (`velite.config.ts`):** Compiles `content/blog/*.mdx`, `content/projects/*.mdx`, and `content/tutorials/*.mdx` into `.velite/` using `rehype-slug`, `rehype-pretty-code` (Shiki `github-dark`), and `rehype-autolink-headings`.
- **Custom MDX Components (`components/mdx-components.tsx`):**
  - `<TLDR>` and `<Note>` callouts (`components/mdx/callouts.tsx`)
  - `<Pre>` terminal code frame with copy-to-clipboard button (`components/mdx/pre.tsx`)
  - `<MDXImage>` (`components/mdx/mdx-image.tsx`)
  - `<BentoHeader>` (`components/mdx/bento-header.tsx`)
- **LaTeX PDF Resume (`lex/resume.tex`):** Printable Emerald Cyber LaTeX resume aligned with `lib/data.ts` and `content/resume.json`.

---

## 4. PWA & Caching Resilience
- **Service Worker ([public/sw.js](file:///f:/Projects/azhagu-swe.github.io/public/sw.js)):**
  - Zero-CDN self-contained SW with build-stamped `CACHE_VERSION` (injected into `out/sw.js` by [scripts/stamp-sw.mjs](file:///f:/Projects/azhagu-swe.github.io/scripts/stamp-sw.mjs)).
  - **Navigations:** Network-First (`cache: "no-cache"`, 4.5s timeout) with `/offline.html` fallback so GitHub Pages updates apply immediately.
  - **`/_next/static/`:** Cache-First, purged automatically on `activate` whenever `CACHE_VERSION` changes.
  - **Feeds (`/sw.js`, `/llms.txt`, `/rss.xml`, `/sitemap.xml`):** Network-only (`cache: "no-cache"`) with cache fallback when offline.
  - **Images & Fonts:** Stale-While-Revalidate.
- **Registration ([components/pwa-register.tsx](file:///f:/Projects/azhagu-swe.github.io/components/pwa-register.tsx)):**
  - Registers only when `NODE_ENV === "production"` (unregisters any localhost dev SW during `next dev`), uses `{ updateViaCache: "none" }`, checks for updates on `visibilitychange`, and reloads once when replacing an active SW.
- **Install Prompt ([components/pwa/install-prompt.tsx](file:///f:/Projects/azhagu-swe.github.io/components/pwa/install-prompt.tsx)):** Lazy-loaded prompt for Chromium `beforeinstallprompt` and iOS Safari instructions.

---

## 5. GitHub API Resilience (`lib/github.ts`)
- **Build-Time Fetch (SSG):** Fetches `/users/:username` and `/users/:username/events?per_page=100` with `AbortSignal.timeout(5000)`, optional `GITHUB_TOKEN` auth, in-memory `buildCache` deduplication, and `FALLBACK_STATS` when offline/rate-limited.
- **Client-Side Cache:** Uses `readClientCache` / `writeClientCache` (`localStorage` + 1-hour TTL) in `GitHubStats` and `ActivityGraph` without issuing uncached client requests.

---

## 6. AI-Readiness, Feeds & SEO
- **Schema.org JSON-LD:** `Person` (`/`, `/about`, `/resume`), `TechArticle` (`/blog/[slug]`, `/tutorials/[slug]`), `SoftwareSourceCode` (`/projects/[slug]`), `Blog` (`/blog`), `CollectionPage` (`/tutorials`).
- **Copy as Markdown ([CopyMarkdownButton](file:///f:/Projects/azhagu-swe.github.io/components/ui/copy-markdown-button.tsx)):** Available on `/projects/[slug]` (raw MDX via `getRawMdxMarkdown`) and `/resume` (formatted from `lib/data.ts` + `content/resume.json`).
- **Automated Feeds:**
  - `public/llms.txt` — generated by [scripts/generate-llms.mjs](file:///f:/Projects/azhagu-swe.github.io/scripts/generate-llms.mjs) from `lib/data.ts`, `content/resume.json`, and Velite collections.
  - `public/rss.xml` — generated by [scripts/generate-rss.js](file:///f:/Projects/azhagu-swe.github.io/scripts/generate-rss.js).
  - `out/sitemap.xml`, `out/robots.txt`, `out/manifest.webmanifest` — generated natively by App Router (`app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`).

---

## 7. CI/CD & Quality Gates
- **[.github/workflows/nextjs.yml](file:///f:/Projects/azhagu-swe.github.io/.github/workflows/nextjs.yml):** Runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build` (with `GITHUB_TOKEN`), verifies `out/index.html`, `out/llms.txt`, and `out/sw.js`, and deploys `out/` to GitHub Pages on `main`.
- **[.github/workflows/lighthouse.yml](file:///f:/Projects/azhagu-swe.github.io/.github/workflows/lighthouse.yml) & [lighthouserc.json](file:///f:/Projects/azhagu-swe.github.io/lighthouserc.json):** Audits `/`, `/projects/`, `/blog/`, `/resume/` with enforced `error` budgets (`performance >= 0.85`, `accessibility >= 0.9`, `best-practices >= 0.9`, `seo >= 0.9`).
- **Playwright ([tests/e2e.spec.ts](file:///f:/Projects/azhagu-swe.github.io/tests/e2e.spec.ts)):** Tests home page, blog navigation, theme attribute, resume print/Copy as Markdown, and project `SoftwareSourceCode` JSON-LD on `chromium` and `Mobile Safari`.

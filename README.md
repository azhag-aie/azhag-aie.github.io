# Azhagu.swe Portfolio PWA

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg) ![License](https://img.shields.io/badge/license-MIT-green.svg) ![Status](https://img.shields.io/badge/status-production-success.svg)

> **High-Performance Personal Portfolio, Case Studies & Technical Blog**  
> Statically exported with Next.js 16 (App Router), React 19, Tailwind CSS v4, Velite MDX, and Playwright + Lighthouse CI quality gates.

---

## Project Overview

This repository powers the portfolio, engineering case studies, technical blog, and interactive/LaTeX resume of **Alagappan P** (`azhag-aie`), statically exported (`output: 'export'`) for zero-runtime hosting on GitHub Pages.

**Live Site:** [https://azhag-aie.github.io](https://azhag-aie.github.io)

### Key Features
- **Static Export & PWA:** Zero-runtime HTML export with a self-contained Service Worker (`public/sw.js`) and build-stamped cache versioning (`scripts/stamp-sw.mjs`).
- **SEO & AI Search (GEO):** Canonical OpenGraph/Twitter metadata, linked Schema.org JSON-LD (`Person`, `WebSite`, `BlogPosting`, `TechArticle`, `SoftwareSourceCode`), `sitemap.xml`, `robots.txt`, `rss.xml`, `llms.txt`, and `llms-full.txt`.
- **Interactive UX:** Lazy-loaded Command Palette (`Cmd+K` / `Ctrl+K`), Giscus comments, Copy-as-Markdown, and interactive + printable LaTeX (`lex/resume.tex`) resume.
- **4-Theme System:** Dynamic `light`, `dark` (Emerald Cyber), `abyss`, and `paper` modes via `next-themes` with reduced-motion support.
- **Quality & CI Gates:** Enforced Lighthouse CI budgets (90+ scores, LCP <= 2.5s, CLS <= 0.1, TBT <= 300ms), ESLint, strict TypeScript (`noUncheckedIndexedAccess`), Playwright E2E tests against `out/`, Dependabot, and `npm audit` security checks.

---

## Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 + React 19 | App Router with static export (`output: 'export'`). |
| **Content Engine** | Velite | Type-safe MDX processing (`rehype-slug`, `rehype-pretty-code`, `rehype-autolink-headings`). |
| **Styling** | Tailwind CSS v4 | CSS-first `@theme` tokens in `app/globals.css`. |
| **Animations** | Framer Motion | GPU-accelerated animations respecting `prefers-reduced-motion`. |
| **Comments** | Giscus | GitHub Discussions integration. |
| **Search** | `cmdk` + Radix UI | Lazy-loaded Command Palette backed by `public/search-index.json`. |
| **Testing & CI** | Playwright + Lighthouse CI | E2E flow verification and automated Core Web Vitals assertions. |

---

## Folder Structure

```text
.
├── .github/              # GitHub Actions (Pages deploy, Lighthouse CI, security) & Dependabot
├── app/                  # Next.js App Router pages, sitemap.ts, robots.ts, manifest.ts
├── components/           # UI primitives, layout, MDX components, JSON-LD, CommandMenu
├── config/               # Site navigation & links (site.ts)
├── content/              # Velite MDX collections (blog/, projects/, tutorials/) & resume.json
├── docs/                 # Architecture specs, design system, and ADRs
├── hooks/                # Custom React hooks (use-sidebar, use-matrix-sound)
├── lex/                  # LaTeX source for printable PDF resume (resume.tex)
├── lib/                  # Portfolio data, SEO helpers, MDX queries, GitHub build/client cache
├── public/               # Static assets, sw.js, rss.xml, llms.txt, llms-full.txt
├── scripts/              # Build generators (generate-rss.js, generate-llms.mjs, stamp-sw.mjs, serve-out.mjs)
└── tests/                # Playwright E2E test suite (e2e.spec.ts)
```

---

## Getting Started

### Prerequisites
- **Node.js:** `>=20.9.0` (matches CI Node 20 LTS)
- **npm**

### Local Development

```bash
git clone https://github.com/azhag-aie/azhag-aie.github.io.git
cd azhag-aie.github.io
npm install
npm run dev
```

Open `http://localhost:3000`.

> **Optional:** Set `GITHUB_TOKEN` in your environment during builds to avoid GitHub API rate limits when fetching build-time profile/activity stats (falls back gracefully to deterministic defaults when unset or offline).

### Verification & Production Build

```bash
npm run lint          # ESLint
npm run typecheck     # Velite codegen + tsc --noEmit
npm run build         # Velite + RSS + llms.txt/llms-full.txt + Next.js export + SW stamp -> out/
npm run test:e2e      # Playwright E2E suite (set PLAYWRIGHT_USE_OUT=1 to test built out/)
npx @lhci/cli autorun # Lighthouse CI against out/
```

---

## Security & License

- **Security:** See [SECURITY.md](./SECURITY.md) for vulnerability reporting guidelines.
- **License:** Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

---

**Designed & Architected by Alagappan P**

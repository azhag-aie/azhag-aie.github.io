# AGENTS.md — AI Engineering Factory Rules

Static-exported (`output: 'export'`) Next.js 16 + React 19 + Tailwind CSS v4 + Velite portfolio for **Alagappan P** (`azhag-aie`), deployed to GitHub Pages (Node `>=20.9.0`, pinned to `20`).

## 1. Commands
- `npm run dev` — Concurrent `velite --watch` + `next dev`
- `npm run typecheck` — `velite && tsc --noEmit`
- `npm run lint` — ESLint (`eslint.config.mjs`)
- `npm run build` — `velite` -> `generate-rss.js` -> `generate-llms.mjs` -> `next build` (`out/`) -> `stamp-sw.mjs`
- `npm run check` — `npm run typecheck && npm run lint && npm run build` (mandatory before done)
- `npm run test:e2e` — Playwright E2E (`PLAYWRIGHT_USE_OUT=1` tests `out/` via `scripts/serve-out.mjs`)
- `npx @lhci/cli autorun` — Lighthouse CI against `out/` (`lighthouserc.json`: >=0.90, LCP <=2500ms, CLS <=0.1, TBT <=300ms)

## 2. Mandatory Engineering Pipeline
Every non-trivial change follows this sequence with zero skipped gates:
**Architect Contract -> Parallel Build -> Staff Review -> QA Browser/Test Verification**
1. **Architect (`architect`):** Read-only contract (types, static-export route plan, CSP/budget impact, disjoint file slices).
2. **Parallel Build (`frontend-engineer`, `content-pipeline-engineer`):** Edit only inside assigned file ownership; load `.agents/skills/*` on demand.
3. **Staff Review (`staff-reviewer`):** Read-only adversarial audit of `git diff` (XSS, CSP, secrets, hydration, metric drift). Rejects defects to builders.
4. **QA Verification (`qa-verifier`):** Runs `npm run check`, artifact audit, `PLAYWRIGHT_USE_OUT=1 npm run test:e2e`, and live browser inspection against `out/`.

## 3. Strict File Ownership (`/swarm` & `/teamwork`)
| Agent / Zone | Exclusive Paths | Notes |
| :--- | :--- | :--- |
| `architect` | Read-only (entire repo) | Never edits files; issues contracts & slices |
| `frontend-engineer` | `app/**`, `components/**`, `hooks/**` | Semantic tokens only; `next/dynamic` `ssr:false` in client only |
| `content-pipeline-engineer` | `content/**`, `config/**`, `lib/**`, `scripts/**`, `lex/**`, `velite.config.ts`, `next.config.mjs`, `public/{sw.js,offline.html,resume.json,image/**,favicon/**}` | Keep metrics synced: `lib/data.ts`, `content/resume.json`, `public/resume.json`, `lex/resume.tex` |
| `staff-reviewer` | Read-only (diff audit) | Never edits files; `APPROVE` or `REJECT` only |
| `qa-verifier` | `tests/**` | Never weakens `tsconfig.json`, `eslint.config.mjs`, or `lighthouserc.json` |
| **Auto-Generated (NEVER EDIT)** | `out/`, `.next/`, `.velite/`, `public/static/`, `public/rss.xml`, `public/llms*.txt`, `public/search-index.json`, `next-env.d.ts`, `playwright-report/`, `test-results/` | Rebuilt by `npm run build` / Playwright |

## 4. Non-Negotiable Constraints & Token Hygiene
- **Static Export (`output: 'export'`):** Every `[slug]` page exports `generateStaticParams()`. `sitemap.ts`, `robots.ts`, `manifest.ts` export `export const dynamic = "force-static"`. Zero `app/api/*`, `cookies()`, or `headers()`.
- **Secrets & APIs:** `GITHUB_TOKEN` is server/build-time only (`lib/github.ts`); client components use `lib/github-cache.ts`. Never commit `.env*`.
- **Styling & Safety:** Keep Tailwind v4 CSS-first `@theme` in `app/globals.css` (never downgrade to v3 or hardcode hex colors; preserve `app/globals.css` / `brand-palette.md` tokens unless asked). Use `<SafeHighlight>` and `<JsonLd>`.
- **Token Hygiene:** Search first, then read targeted `StartLine`/`EndLine` slices; NEVER read/dump `node_modules/`, `package-lock.json`, `.next/`, `.velite/`, `out/`, or full build logs; summarize failures cleanly; `/compact` after major milestones.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

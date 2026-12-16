# Agent & Developer Skills (Repeatable Workflows)

Concise checklists for common tasks in `azhag-aie.github.io`.

---

## 1. Add a New MDX Blog Post
1. **Create the file** at `content/blog/<slug>.mdx` (lowercase kebab-case filename; becomes `/blog/<slug>`).
2. **Add valid Velite frontmatter** matching `velite.config.ts` (`posts` collection):
   ```mdx
   ---
   title: "Concise Title (<= 99 chars)"
   description: "One-sentence technical summary (<= 999 chars)"
   date: "YYYY-MM-DD"
   published: true
   tags: ["Architecture", "Java", "Performance"]
   image: "/image/optional-cover.webp"
   ---
   ```
3. **Author content** using standard Markdown + registered MDX components from `components/mdx-components.tsx`:
   - `<TLDR>...</TLDR>`
   - `<Note>...</Note>`
   - Code blocks are syntax-highlighted at build time by `rehype-pretty-code` (`github-dark`).
4. **Verify:** Run `npm run build` — Velite validates the schema, `generate-rss.js` updates `public/rss.xml`, `generate-llms.mjs` updates `public/llms.txt`, and `app/sitemap.ts` includes `/blog/<slug>`.

---

## 2. Add a Project Case Study via Velite
1. **Optimize media first** (if adding screenshots): place source image in `public/image/` and run `node scripts/optimize-images.mjs` to produce `.webp`.
2. **Create the case study** at `content/projects/<slug>.mdx` matching `velite.config.ts` (`projects` collection):
   ```mdx
   ---
   title: "Project Name"
   description: "Quantified engineering summary (latency, scale, impact)"
   date: "YYYY-MM-DD"
   image: "/image/project-cover.webp"
   demo: "https://example.com"
   repo: "https://github.com/azhag-aie/repo"
   tags: ["Java", "Spring Boot", "Redis"]
   ---
   ```
   *(Note: `velite.config.ts` defines `demo` and `repo` as optional URLs; keep descriptions crisp for cards and JSON-LD `SoftwareSourceCode` output.)*
3. **Structure the narrative** consistently: *The Stakes* → *The Challenge* → *The Architecture* → *Key Technical Decisions* → *Impact* (table).
4. **Verify:** Run `npm run build` and check `/projects/<slug>` in `out/projects/<slug>/index.html` and `public/llms.txt`.

---

## 3. Create a Static-Safe, Accessible UI Component
1. **Server Component by default:** Omit `"use client"` unless the component uses hooks, browser APIs, or event handlers.
2. **Lazy-load heavy client widgets:** Wrap interactive/optional widgets (`cmdk`, `@giscus/react`, drawers) with `next/dynamic` so initial page hydration JS stays small.
3. **Use semantic tokens only:** Style with classes from `app/globals.css` (`bg-card/50`, `border-border/50`, `text-primary`, `text-muted-foreground`) and `cn()` from `lib/utils.ts`. Never modify `app/globals.css` palette tokens.
4. **Prefer CSS motion utilities** (`.luxury-transition`, `.ghost-hover`, `.cta-lean-in`) over `framer-motion` for simple hover/fade effects.
5. **Accessibility & Hydration:**
   - Use semantic HTML (`<section aria-label="...">`, `<button type="button">`, `aria-label` on icon-only controls).
   - Never use `Math.random()` or `Date.now()` during initial render (causes static export hydration mismatches).
   - Respect `prefers-reduced-motion` for decorative animations.
   - Use `<SafeHighlight text={...} />` (`lib/safe-highlight.tsx`) instead of `dangerouslySetInnerHTML` for inline `<strong>` emphasis.
6. **Verify:** Run `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `npx playwright test`.

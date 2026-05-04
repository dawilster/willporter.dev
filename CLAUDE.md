@AGENTS.md

# willporter.dev

Personal site for Will Porter. Showcase of projects, long-form writing, and an
about page. Aimed at engineers — quiet, content-first, no marketing fluff.

## Stack

- Next.js 16 App Router (Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme inline` in `app/globals.css`)
- MDX via `@next/mdx` (Turbopack-compatible: plugins passed as **string + options**, not function references)
  - `remark-frontmatter` (must use `"yaml"` option string, not `{}`)
  - `remark-gfm`
  - `rehype-pretty-code` for syntax highlighting
- Fonts: Geist Sans, Geist Mono, Fraunces (serif italic accent)
- Theme: light/dark via `data-theme` attribute on `<html>`, persisted in localStorage, system-preference fallback. No-flash init script lives in `app/layout.tsx`.

## Layout

```
app/
  layout.tsx              # Header, footer, theme init script
  page.tsx                # Home (hero, currently, featured projects, recent writing)
  theme-toggle.tsx        # Client component for the toggle
  globals.css             # CSS variables, prose styles, theme palettes
  about/page.tsx          # Bio + photos
  projects/page.tsx       # Full project list, anchor-linkable (#slug)
  writing/
    page.tsx              # Post index, grouped by year
    [slug]/page.tsx       # Dynamic MDX post page (generateStaticParams)
content/writing/*.mdx     # Blog posts with YAML frontmatter
lib/
  posts.ts                # Reads MDX files, parses frontmatter via gray-matter
  projects.ts             # Static project list with type-safe shape
public/about/*.jpg        # Optimized portraits used by the about page
mdx-components.tsx        # MDX component overrides (currently passthrough)
```

## Adding a blog post

Drop a `.mdx` file into `content/writing/`. Required frontmatter:

```yaml
---
title: "Title in sentence case"
description: "One-sentence hook for the index and meta description"
date: "YYYY-MM-DD"
tags: ["tag-one", "tag-two"]
---
```

Reading time is auto-calculated. Posts are sorted by date desc and grouped by
year on `/writing`. `dynamicParams = false` on the post route — adding a new
file requires a dev-server restart in some Turbopack states.

## Adding a project

Edit `lib/projects.ts`. Each project has `slug`, `name`, `tagline`, `description`,
`stack[]`, `status`, `year`, optional `featured`, optional `links[]`. Featured
projects show on the home page. The projects page renders all of them with
`scroll-mt-24` for fragment-link landing.

External links open in `target="_blank" rel="noopener noreferrer"`.

## Images

Images live in `public/about/` (or wherever appropriate under `public/`). Convert
phone-shot HEIC and large camera JPGs with ImageMagick before committing:

```bash
magick INPUT.HEIC -auto-orient -resize "1600x1600>" -quality 82 -strip OUT.jpg
```

`-auto-orient` is non-negotiable — many camera files have EXIF rotation that
HTML/CSS doesn't honour after some pipelines. Always use the `next/image`
component; the about page wraps it in a `Figure` helper that constrains size.

## Theme palette

Defined in `app/globals.css`:

- `--bg`, `--bg-elevated`, `--fg`, `--fg-muted`, `--fg-subtle`
- `--border`, `--border-strong`
- `--accent` (warm orange — `#b8451f` light, `#e8763d` dark), `--accent-fg`

Tailwind exposes them as `bg-bg`, `text-fg-muted`, `border-border-strong`, etc.
via the `@theme inline` block. Don't hardcode colours — use the tokens so
both themes stay in sync.

## Voice

Will writes the prose. Be careful editing existing copy — keep the dry,
specific, no-hype voice. No marketing adjectives. Real numbers and real
project names beat vague claims.

## Running

```bash
pnpm dev       # Turbopack on :3000
pnpm build     # Production build
pnpm lint
```

Dev server picks up MDX, TSX, and CSS changes via HMR. Changes to
`next.config.ts` require a manual restart.

## Local-only inline editor

When `NODE_ENV === "development"` editable pages render a floating
`edit ✎` pill in the bottom-right corner. Clicking it opens a slide-over
panel with the raw MDX in a textarea. Save (`⌘S`) writes back to
`content/<doc>.mdx`; Turbopack HMR re-renders the page.

Currently editable docs:

- `content/writing/<slug>.mdx` — every blog post
- `content/about.mdx` — the about page

To make another page editable, render it from an MDX file inside `content/`
and add `<EditPanel doc="..." initialSource={getDocSource("...") ?? ""} />`
gated on `isDev`.

- UI: `app/_components/edit-panel.tsx` (client component, takes a `doc` prop)
- API: `app/api/dev/edit/route.ts` — POST `{ doc, content }`, refuses with
  404 in production, validates the doc id against a path-safe regex and
  resolves inside `CONTENT_DIR` to block traversal
- File ops: `lib/posts.ts` — `getDocSource`, `writeDocSource`
- MDX components: custom React components used inside MDX (`<Figure>` etc)
  must be registered in `mdx-components.tsx` so they're available globally
  in any `.mdx` file

The edit pill **never renders** in production builds because pages gate it
on `process.env.NODE_ENV === "development"`. The API route **also** refuses
(404) outside dev as belt-and-braces.

## Known gotchas

- **Turbopack + MDX plugins**: must be string-form (`["plugin-name", options]`),
  not imported function refs. `remark-frontmatter` needs `"yaml"`, not `{}`.
- **next/image cache**: when replacing a file in `public/` while keeping the
  same filename, the optimization cache may still serve the old image —
  delete `.next` and restart dev if it persists.
- **Tailwind v4 `@theme inline`**: dark-mode swapping works through CSS variable
  reassignment under `[data-theme="dark"]`, not Tailwind's `dark:` variant.

# julha.design (v2)

Bilingual (EN / PT-BR) static site built with [Astro](https://astro.build). No client-side framework, no jQuery, no Bootstrap.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Deploy on Netlify: it reads `netlify.toml` (build command, publish folder, root redirect by browser language, and the contact form).

## Where things live

| What | Where |
|---|---|
| Interface text and the copy of Home, About, Research, Contact | `src/i18n/en.json`, `src/i18n/pt-br.json` |
| Blog posts | `src/content/blog/en/*.md`, `src/content/blog/pt-br/*.md` |
| Case studies | `src/content/work/{en,pt-br}/<slug>.md` |
| Resources (Figma, downloads, tools, games) | `src/content/resources/*.json` |
| Publications, talks, awards, press | `src/data/research.ts` |
| Email, social links, agency link | `src/lib/site.ts` |
| Colors, type, spacing | top of `src/styles/global.css` |
| Games and legacy demos | `public/play/` |

## Write a post

1. Create `src/content/blog/en/my-post.md` (or in `pt-br/`) with this front-matter:

```md
---
title: "My post"
description: "One sentence for the list and for search."
date: 2026-01-15
translationStatus: pending   # pending = banner promises a translation; none = no promise
translationKey: my-post      # optional: same key in both languages links them
tags: ["design"]
cover: landscape             # landscape | poster | square
---
```

2. Translating later: create the file in the other language folder with the same `translationKey`. The language switch then jumps straight to it, `hreflang` tags appear, and the "not translated" banner disappears. Until then, each language lists only its own posts.

Set `draft: true` to hide a post.

## Add a case study

Copy an existing pair from `src/content/work/`. In the `pt-br` file, `translated: false` shows the English body with a notice while title, summary and details stay in Portuguese. Set it to `true` once you write the Portuguese body.

## Images

Every image is a gray placeholder (`src/components/Placeholder.astro`, or the `.ph` classes inside Markdown). To swap one for a real image, put the file in `src/assets/` and use Astro's `<Image />` (it converts to WebP and sets sizes), or `![alt](./file.webp)` in Markdown. Write real alt text.

## Before going live: things only you can fill in

- [ ] `src/lib/site.ts`: confirm the `url`, and decide if the agency is linked (`agency.url`). Empty hides every mention of it.
- [ ] `astro.config.mjs`: `site` must be the live domain.
- [ ] Figma links in `src/content/resources/*.json` (`url` is empty on 5 of them; those cards show "Link coming soon").
- [ ] CV PDFs: save as `public/cv/julia-de-belli-en.pdf` and `julia-de-belli-pt.pdf`. The links appear automatically.
- [ ] Photos and cover images (all placeholders).
- [ ] Research page: confirm the wording about the short paper and the Master's in `src/i18n/*.json` (`research.now`).
- [ ] `public/robots.txt`: update the sitemap URL if the domain differs.
- [ ] Pixel Brazil case study: write the design story (marked with a TODO comment in the file).

# What changed from the old repo

## Removed
| Old | Why |
|---|---|
| `node_modules/`, `package-lock.json` (old), `.DS_Store`, `cover_v3.psd` | Should never have been committed |
| `poster.js`, `md_texts/`, `blog/*.html`, `blog.html` | Replaced by Markdown content collections. The old generator used file modification dates and produced pages with no styles or navigation |
| `main.css`, Bootstrap 4, jQuery, Popper, bootstrap-icons, Google Fonts links | Replaced by one stylesheet and self-hosted variable fonts |
| `js/main.js`, `script.js`, `js/typing.js`, `vanilla_dex/old.js` | Dead code: unused, or erroring on load |
| `index.html`, `about.html`, `work.html`, `nda.html`, `ai-art.html`, `projects/*/*.html` | Rebuilt as Astro pages and content |
| `assets/` rasters (covers, photos, `me.svg`, `logo.png`, `julia_header.png`, `ai-gallery/`, blog images) | Replaced by gray placeholders. Several were 2-4 MB |
| `cv_2025_julia-de-belli.pdf`, `CV-julia_de_belli.pdf` | Not carried over: the English one lists "UI Developer" and the 2025 one is the marketing CV and contains a phone number. Publish new ones for the new positioning |
| `freecodecamp/`, `dozhu/`, `projects/felix/`, `projects/batalha/`, `projects/brazil/pixe-brazil.html` | Orphans (nothing linked to them), or a duplicate of the site's own page. Still in git history |
| `CNAME` | GitHub Pages file. The site is deployed on Netlify, and the file listed two domains |

## Kept
`monogram.svg`, favicons, the palette (coral, deep purple, cream, tiffany), Montserrat, the highlighter hover, the cat joke, all copy, the Vanilla Pokédex and the two Olympic quizzes (untouched, in `public/play/`).

## Moved out of the personal site
The `Social Media` case study (belongs to the agency). `lamen.recife` stays here as the tech case study, with a hook (`agencyNote`) for linking its marketing side.

## Fixed along the way
- Contact form: the old script threw an error before registering its submit handler, and `simulatedSuccess = true` was a placeholder, so submissions probably never arrived. The new form is a real Netlify form with a spam honeypot and an email fallback. After the first deploy, send a test message and check the Netlify dashboard.
- Footer said "© 2023 Linus". Now it uses your name and the current year.
- `<title>` said "Web Developer", the hero "product designer", the meta "Designer for hire". One positioning now.
- `lang="en-us"` was hardcoded. Now `en` / `pt-BR` per page, plus `hreflang`, canonical URLs, sitemap and one RSS feed per language.
- Blog: dates come from front-matter, not file dates. Broken links in "Design and Open-Source" fixed (empty `<a>` tags, Firefox URL), and three typos.
- Contrast: tiffany on cream was about 2:1. It is now only a highlighter behind dark text; links and buttons use a darker coral.
- 70 images with no alt text: every placeholder now has an `aria-label` to turn into alt text.

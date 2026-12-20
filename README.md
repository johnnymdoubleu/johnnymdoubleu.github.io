[![Built with Astro](https://astro.badg.es/v2/built-with-astro/medium.svg)](https://astro.build)

### Features:
* ✅ Astro 7
* ✅ Tailwind CSS (via `@tailwindcss/vite`)
* ✅ Alpine.js
* ✅ TypeScript
* ✅ English and Korean language support (`/` and `/kr/`, `<html lang="ko">` on Korean pages)
* ✅ Localisation with Astro's native i18n routing and `hreflang` (`en`, `ko`, `x-default`)
* ✅ Dark/light mode
* ✅ Bilingual Latest News feed (`src/data/news.json`) with full localized dates, optional `kr` overrides (automatic English fallback), 2-item seamless auto-scroll (`prefers-reduced-motion` aware), and manual wheel/touch/keyboard browsing
* ✅ SEO & AI discoverability: Schema.org JSON-LD (`Person`, `WebSite`, `ScholarlyArticle`, `Chapter`, `Thesis`), auto-generated `/llms.txt`, updated `robots.txt` for search & AI crawlers, and optimised OpenGraph/Twitter metadata
* ✅ Blog using Astro Content Collections
* ✅ Discussions with Giscus
* ✅ CMS for editing blog posts with Sveltia CMS
* ✅ Localised sitemap & RSS feeds
* ✅ Progressive Web App support

### Project Structure

Inside my Astro project, you will see the following folders and files:

```text
├── public/
│   ├── admin/
│   └── robots.txt
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BaseHead.astro
│   │   └── LatestNewsCarousel.astro
│   ├── content/
│   │   └── blog/
│   ├── data/
│   │   └── news.json
│   ├── layouts/
│   │   └── Layout.astro
│   ├── locales/
│   │   ├── en.json
│   │   ├── kr.json
│   │   └── locales.d.ts
│   ├── pages/
│   │   ├── kr/
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   ├── conference.astro
│   │   ├── index.astro
│   │   ├── llms.txt.ts
│   │   ├── publication.astro
│   │   ├── rss.xml.ts
│   │   └── teaching.astro
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   ├── blog.ts
│   │   ├── i18n.ts
│   │   ├── site.ts
│   │   └── t.ts
│   ├── consts.ts
│   └── content.config.ts
├── .nvmrc
├── astro.config.mjs
├── package.json
├── README.md
├── tailwind.config.cjs
└── tsconfig.json
```

Astro looks for `.astro`, `.md`, and `.mdx` files in the `src/pages/` directory. Each page is exposed as a route based on its filename and directory structure.

English is the default language and uses unprefixed routes such as `/about/` and `/blog/`. Korean pages use the `/kr/` prefix, such as `/kr/about/` and `/kr/blog/`, while setting `<html lang="ko">` and emitting `hreflang` alternate links (`en`, `ko`, `x-default`). Localisation is handled using Astro's native i18n routing together with the project-specific utilities in `src/utils/i18n.ts` and `src/utils/t.ts`.

The `src/components/` directory contains reusable Astro components used throughout the website, including `BaseHead.astro` (SEO, OpenGraph/Twitter tags, `hreflang`, and JSON-LD injection) and `LatestNewsCarousel.astro` (the bilingual, 2-item scrolling news component).

The `src/data/news.json` file stores landing-page announcements in a single source of truth. Each entry supports an optional `kr` object (`title`, `description`, and optional `date` / `url`); any omitted field automatically falls back to English on `/kr/`. Dates are automatically formatted as full localised dates (including date ranges such as `8–11 Sept 2026` / `2026년 9월 8–11일`).

### SEO & AI Discoverability

* **`src/consts.ts`**: Defines canonical site metadata (`SITE_URL`, `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_DESCRIPTION_KR`, `AUTHOR_EMAIL`, and `AUTHOR_SAME_AS`).
* **Structured Data (JSON-LD)**: `index.astro` emits `Person` and `WebSite` schema, and `publication.astro` emits `ScholarlyArticle`, `Chapter`, and `Thesis` schema linked to the author entity.
* **`src/pages/llms.txt.ts`**: Generates `/llms.txt` at build time in Markdown with your profile, affiliations, research interests, key pages, selected publications, external profiles, and live entries from `src/data/news.json`.
* **`public/robots.txt`**: Points to `https://johnnymdoubleu.github.io/sitemap-index.xml` and explicitly allows major search and AI crawlers (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).

The `src/content/` directory contains collections of related Markdown and MDX documents. Blog posts are stored in `src/content/blog/` and configured through `src/content.config.ts` using Astro's Content Layer API. The `getCollection()` and `render()` functions are used to retrieve and render blog posts.

Static assets such as images, icons, generated PWA assets, `robots.txt`, and CMS configuration files are placed in the `public/` directory.

Tailwind CSS is integrated via `@tailwindcss/vite` in `astro.config.mjs`, with site-wide styles defined in `src/styles/global.css`.

### Want to learn more about Astro?

Check out the [Astro documentation](https://docs.astro.build) or join the [Astro Discord server](https://astro.build/chat).

# Starlight — docfw-cmp

This directory contains the bilingual **Starlight** implementation for the
[`docfw-cmp`](https://github.com/daiksud/docfw-cmp) documentation-framework
comparison. It uses Astro 7 and Starlight 0.41 and publishes the same 38
English/Japanese content routes as the other completed samples.

## Included behavior

- static, directory-style output under `/docfw-cmp/starlight/`
- full English/Japanese page parity and Starlight's localized UI
- automatic sidebar and table-of-contents generation
- built-in Pagefind local search and dark/light/automatic themes
- MDX with a live Astro counter component
- client-rendered Mermaid examples
- Expressive Code, footnotes, and KaTeX math
- Astro asset-pipeline and CSS-customization examples
- path-preserving locale selection
- a static framework-root browser-language redirect

GitHub-style `[!NOTE]` blockquote alerts are deliberately reported as partial
support: Starlight provides its own Aside component/directive, but exact GitHub
Alert syntax needs an additional remark plugin or content conversion.

## Requirements

- [Bun](https://bun.sh/) 1.3.14 or newer

Bun is both the package manager and JavaScript runtime. Every Astro command in
`package.json` uses `bun --bun`, including the development, check, build, and
preview scripts.

## Development

```sh
bun install
bun run dev
```

Open <http://localhost:4321/docfw-cmp/starlight/en/> or the Japanese mirror at
<http://localhost:4321/docfw-cmp/starlight/ja/>.

## Build and preview

```sh
bun run check
bun run build
bun run preview
```

The deployable static output is `dist/`. `astro build` also generates
Starlight's Pagefind index in `dist/pagefind/`; search does not return results
in the development server.

## GitHub Pages details

`astro.config.mjs` sets:

- `site: 'https://daiksud.github.io'`
- `base: '/docfw-cmp/starlight'`
- `output: 'static'`
- `trailingSlash: 'always'` and `build.format: 'directory'`

The last two settings ensure every documentation URL is emitted as
`<route>/index.html`, matching the cross-framework route contract and GitHub
Pages directory serving. `public/index.html` is copied to `dist/index.html`
and selects `./en/` or `./ja/` because a static host cannot run locale
middleware.

## Content layout

```text
src/
├── components/             # Counter and Mermaid examples
├── content.config.ts       # Starlight docs collection
├── content/docs/
│   ├── en/                 # 19 English pages
│   └── ja/                 # 19 Japanese pages
├── assets/                 # Astro-imported source assets
└── styles/custom.css       # Theme tokens and demo styles
```

The criterion routes are: `gfm`, `markdown-extensions`, `mdx-mdc`, `mermaid`,
`sidebar-generation`, `search`, `i18n`, `dark-mode`, `image-optimization`,
`asset-placement`, `ssg`, `docs-directory`, `repo-complexity`, `customization`,
and `documentation-richness`, plus the criteria index.

## Implementation caveats

- Mermaid diagrams in this sample become SVG in the browser. Their surrounding
  page is prerendered, but the diagrams themselves need JavaScript.
- Local SVGs retain vector form. Astro can optimize supported imported raster
  assets, while files in `public/` are copied unchanged.
- The standard `docsLoader()` reads `src/content/docs/`; arbitrary content
  placement requires a custom collection/page integration.

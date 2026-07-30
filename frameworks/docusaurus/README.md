# Docusaurus — docfw-cmp

This directory is the Docusaurus chapter of
[docfw-cmp](https://github.com/daiksud/docfw-cmp): a bilingual, executable
comparison site covering the same 15 criteria and route suffixes as every
other framework sample.

## Stack snapshot

Versions were checked on **2026-07-19** and are locked in `bun.lock`.

| Boundary | Package or behavior | Classification |
| --- | --- | --- |
| Generator and default UI | Docusaurus `3.10.2`, classic preset/theme | Official stable |
| UI runtime | React / React DOM `19.2.7` | Docusaurus-supported peer |
| Diagrams | `@docusaurus/theme-mermaid` `3.10.2` | Official Docusaurus theme |
| Local search | `@easyops-cn/docusaurus-search-local` `0.55.2` | Maintained community theme |
| Runtime and package manager | Bun `1.3.14` | Repository toolchain and verified compatibility boundary |

Docusaurus 3.10.2 is the current stable release. The official 3.10 release
notes describe it as the last v3 minor line and document opt-in v4 preparation
flags. This sample stays on the stable v3 defaults rather than enabling v4
future behavior prematurely.

## Install and develop

Run commands from this directory:

```sh
bun install
bun run start       # English development server
bun run start:ja    # Japanese development server
```

Docusaurus serves one locale per development process. The configured URLs are:

- `http://localhost:3000/docfw-cmp/docusaurus/en/`
- `http://localhost:3000/docfw-cmp/docusaurus/ja/`

## Production build

```sh
bun run build
bun run verify
bun run serve
```

All three entry points run with Bun. The build wrapper also launches both
locale-specific Docusaurus CLI processes through the current Bun executable;
the preview server uses `Bun.serve`, and the verifier rejects a non-Bun
runtime. The wrapper disables Docusaurus's persistent Webpack cache because it
records an invalid optional `ws` resolution under Bun 1.3.14; this affects
incremental build speed, not the generated site.

The preview server maps `build/` to
`http://127.0.0.1:4173/docfw-cmp/docusaurus/`, matching the production base
path. Build again before previewing changed sources.

`bun run verify` enforces the 19+19 route set, directory-style HTML, exact hub
link, locale counterparts, and a 19-page local search index for each language.

The build wrapper runs Docusaurus once per locale, normalizes its localized
output directories, and writes a static language selector at the framework
root:

```text
build/
├── index.html                 # navigator.language selector; ja -> ./ja/, otherwise ./en/
├── en/                        # 19 directory-style English routes
└── ja/                        # the same 19 Japanese routes
```

`build/` is the workflow output to publish under
`/docfw-cmp/docusaurus/`. There are exactly 38 locale documentation routes:
each locale has an overview, assessment, local-running guide, criteria index,
and 15 criterion pages. `trailingSlash: true` emits every leaf as
`route/index.html`.

Docusaurus normally omits the default locale name from its URL. This project
sets explicit locale base URLs and builds each locale independently so both
`/en/` and `/ja/` are present and locale switching can preserve the remaining
path.

## Search route boundary

The local-search theme builds a hashed Lunr index per locale and provides
instant navbar suggestions without any network service or credentials. Its
upstream theme also unconditionally adds a standalone `/search/` page. That
would create a twentieth route in each locale and break docfw-cmp's fixed
19-route contract.

`plugins/search-local-no-page.mjs` delegates to the upstream theme but omits
only its `contentLoaded` route registration. Index generation, Japanese/English
tokenization, keyboard focus, result highlighting, and suggestion navigation
remain enabled. The upstream “see all results” footer is hidden because its
destination is intentionally absent. This is a project-specific integration
boundary to retest when upgrading the search theme.

## Navigation and theme

- The top-left `docfw-cmp` brand links to `/docfw-cmp/`, outside this framework
  base path.
- Docusaurus's locale dropdown preserves the current document ID while moving
  between the explicit English and Japanese base URLs.
- The classic color-mode control follows the system preference initially and
  persists an explicit visitor choice.
- `sidebars.mjs` uses native filesystem autogeneration; frontmatter positions
  and localized `_category_.json` files control ordering and labels.
- The right-hand table of contents includes level-two and level-three headings.

## Content and feature boundaries

English sources live in `docs/`. Japanese sources use the standard Docusaurus
translation tree at
`i18n/ja/docusaurus-plugin-content-docs/current/`. Both contain exactly the
same 19 Markdown/MDX paths; translation and parity are author responsibilities.

The criterion pages distinguish Docusaurus capabilities from project additions:

- MDX, admonitions, filesystem sidebars, i18n, dark mode, static generation,
  and theme extension points are native.
- Mermaid uses the official Docusaurus theme package.
- Offline search is a community theme.
- Common GFM syntax works, but Docusaurus admonitions—not GitHub's `[!NOTE]`
  blockquote convention—are the documented callout syntax.
- Docusaurus core bundles referenced assets but does not automatically create
  resized responsive image variants or modern raster formats.
- Nuxt MDC is not parsed; React components in MDX are the native alternative.

## Directory structure

```text
frameworks/docusaurus/
├── docs/                         # 19 English pages and co-located demo asset
├── i18n/ja/
│   └── docusaurus-plugin-content-docs/current/
│       └── ...                   # matching 19 Japanese pages
├── plugins/
│   └── search-local-no-page.mjs # retain local index/UI, omit extra route
├── scripts/
│   ├── build.mjs                # two locale builds + root selector
│   ├── serve.mjs                # base-aware static preview server
│   └── verify.mjs               # route, link, and search-index contract
├── src/
│   ├── components/              # React counter example
│   ├── css/custom.css           # Infima variables and demo styles
│   └── theme/                   # exact project-hub link
├── static/img/                  # copied public asset fixtures
├── docusaurus.config.mjs
├── sidebars.mjs
├── package.json
└── bun.lock
```

The package intentionally does not set `package.json#type` to `module`.
Docusaurus's generated Webpack registry uses `require.resolveWeak` during SSR;
setting the whole package to ESM classifies that generated registry
incorrectly. Project-authored Bun entry points use explicit `.mjs`, so they
remain ESM without changing the package-wide module interpretation.

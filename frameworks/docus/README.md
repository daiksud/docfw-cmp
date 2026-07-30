# Docus — docfw-cmp

This directory contains the Docus implementation of
[`docfw-cmp`](https://github.com/daiksud/docfw-cmp): a bilingual, static,
hands-on comparison site with the same 38 documentation routes as the other
framework samples.

## Stack and boundaries

- Docus 5.12.3 (Nuxt layer)
- Nuxt 4 (4.5.0 in the checked-in lockfile) and Nuxt Content 3.15
- Docus's Nuxt UI theme, generated navigation, client-side Fuse.js search,
  locale switcher, and color-mode control
- A small local Mermaid client component, because Mermaid fence rendering is
  not a Docus core feature

The content roots are `content/en/` and `content/ja/`. Numeric filename
prefixes control generated navigation order and are removed from public URLs.
Docus provides its theme, filesystem navigation, search, color mode, MDC,
Nuxt Image integration, and Nuxt Content routing. The header, page controls,
and landing chrome are Docus's own; this project owns only the Pages base
path, bilingual authored content, and the Mermaid renderer.

## Requirements

- [Bun](https://bun.sh/)

## Local use

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

The configured base is `/docfw-cmp/docus/`; open
`http://localhost:3000/docfw-cmp/docus/en/`.

Build the GitHub Pages-ready static output with:

```sh
bun run build
```

Nuxt writes the result to `.output/public`. `autoSubfolderIndex` is enabled so
every document is emitted as `route/index.html`, matching the shared trailing-
slash URL contract. The static root selector sends Japanese browser locales to
`./ja/` and all others to `./en/`.

The deployed entry points are:

- <https://daiksud.github.io/docfw-cmp/docus/>
- <https://daiksud.github.io/docfw-cmp/docus/en/>
- <https://daiksud.github.io/docfw-cmp/docus/ja/>

## What the sample demonstrates

All 15 criteria have mirrored English and Japanese pages. The working sample
includes generated locale-specific navigation and table of contents, local
search without a hosted service, a path-preserving locale control, dark mode,
MDC callouts and a live component, syntax highlighting, public assets, and a
client-rendered Mermaid diagram. GitHub Alert blockquote syntax, MDX, and
automatic Mermaid fences are explicitly reported as unsupported rather than
presented as Docus features.

## Directory map

```text
app/                         # Demo components, one layer override, and styles
content/en/                  # 19 English documents
content/ja/                  # 19 Japanese mirror documents
public/index.html            # Static framework-root locale selector
public/assets/               # Stable copied asset fixture
server/plugins/              # Base-aware favicon output adjustment
nuxt.config.ts               # i18n, Pages base, and prerender contract
```

## Implementation caveats

- Mermaid SVGs are produced after hydration, so the surrounding page is static
  but the diagram itself requires JavaScript.
- `search.fts` remains `false`, selecting Docus's client-side Fuse.js path. The
  index is generated from the current locale collection and needs no API key.
- Nuxt Content uses its `bun` SQLite connector and the Nuxt CLI runs through
  `bun --bun`. Docus still declares `better-sqlite3` as a peer dependency, but
  this build neither runs its native install script nor loads its ABI-specific
  addon.
- Docus prerendering is intentionally serialized. Its locale-aware page
  queries can otherwise cross request state under the parallel, multi-site
  comparison build and intermittently return a 404 for one locale's entry
  pages.
- Docus's stock page header ships a "Copy page" control backed by raw Markdown
  endpoints, so `.output/public/raw/` now contains a Markdown twin per document.
  Those endpoints assume a root-hosted site; under this sample's nested
  `/docfw-cmp/docus/` base the button is present but not wired to the emitted
  files. The behavior is left as Docus ships it.
- The project overrides Docus's SEO composable (`app/composables/useSeo.ts`)
  because the upstream canonical URL logic does not include a nested
  `app.baseURL` by itself.
- `app/components/app/AppHeaderLeft.vue` is the only shadowed layer component
  left, and it is deliberately benign: it keeps Docus's locale-aware home link
  and only emphasizes the brand text, so the customization criterion page has a
  live example of the override mechanism. Everything else in the header,
  including the stock "Copy page" and MCP dropdown, is Docus as shipped.

The dated `/assessment/` pages separate hands-on conclusions from linked,
externally verifiable facts.

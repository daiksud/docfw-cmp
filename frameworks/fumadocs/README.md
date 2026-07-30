# Fumadocs — docfw-cmp

This directory contains the Fumadocs implementation of
[`docfw-cmp`](https://github.com/daiksud/docfw-cmp): a bilingual, static,
hands-on comparison site with the same 38 directory-style documentation routes
as the other framework samples.

## Stack and boundaries

- Next.js 16.2 with static export
- Fumadocs Core and Base UI 16.11.5, plus Fumadocs MDX 15.2
- Tailwind CSS 4 and React 19
- Fumadocs Loader page trees for routing, navigation, and sidebars
- Fumadocs's static Orama search client, including a Japanese tokenizer
- Fumadocs UI language and theme controls
- MDX components, KaTeX math, and build-time Mermaid SVG rendering
- Bun 1.3.14 or newer as the only JavaScript runtime and package manager

The current Fumadocs static template installs the renamed UI package through
the compatibility alias `fumadocs-ui: npm:@fumadocs/base-ui`. Fumadocs supplies
i18n primitives and translated UI hooks, while this application owns its
`en`/`ja` routes, Japanese strings, and content parity.

## Local use

The only runtime requirement is Bun 1.3.14 or newer. Package installation,
Next.js and Fumadocs CLIs, TypeScript, builds, and static preview all run under
Bun; no second JavaScript runtime is required.

CI installs with `bun install --frozen-lockfile --ignore-scripts`. Both the
type-check and build commands explicitly generate the typed Fumadocs content
collection, so they also work when lifecycle scripts are disabled and no
`.source/` cache exists.

```sh
bun install
bun run dev
```

The configured base path is active in development. Open
<http://localhost:3000/docfw-cmp/fumadocs/en/> or the Japanese `/ja/` mirror.

Run the type check and produce the GitHub Pages-ready export with:

```sh
bun run types:check
bun run build
```

Next.js writes the deployable site to `out/`. `output: 'export'`,
`trailingSlash: true`, and the `/docfw-cmp/fumadocs` base path make each page a
`route/index.html` file with base-prefixed links. `public/index.html` becomes
the framework-root locale selector, sending Japanese browser locales to
`./ja/` and all others to `./en/`.

`bun run preview` uses Bun's native HTTP server to expose `out/` at
<http://localhost:3000/docfw-cmp/fumadocs/>. The repository-root `mise run
build` and `mise run serve` tasks provide the same base path with every
framework and the project hub assembled together.

## What the sample demonstrates

All 15 comparison criteria have English and Japanese pages under
`content/docs/<locale>/criteria/`. The implementation exercises:

- native MDX with a locale-aware live React counter; MDC is explicitly
  reported as unsupported
- GFM tables, task lists, strikethrough, links, and Fumadocs `Callout`; exact
  GitHub Alert blockquote syntax is reported as partial support
- KaTeX via `remark-math`/`rehype-katex` and Mermaid fences converted to static
  SVG with `beautiful-mermaid`
- automatic locale-specific sidebars, previous/next links, table of contents,
  dark mode, and Fumadocs UI's language controls
- static Orama indexes exported at `out/api/search` and queried entirely in
  the browser; this avoids a production server but makes index download size a
  consideration for large sites
- public and content-co-located assets, custom CSS tokens, and static-image
  behavior

Next.js image optimization is intentionally disabled because the GitHub Pages
target has no image-optimizer server. The sample evaluates static asset
authoring and layout, not runtime resizing or format conversion.

## Directory map

```text
app/                       # Next.js layouts, docs route, static search route
components/                # Provider, static search client, and MDX components
content/docs/en/           # 19 English documents
content/docs/ja/           # 19 Japanese mirror documents
lib/                       # Fumadocs source, i18n, and shared layout config
public/index.html          # Static framework-root locale selector
scripts/preview.mjs        # Pages-base-aware Bun-native static preview
source.config.ts           # Content schema and MDX plugins
next.config.mjs            # Static export, base path, trailing-slash contract
```

The dated `/assessment/` pages distinguish hands-on judgments from externally
verifiable package and documentation facts. The `/criteria/` index classifies
each feature as built in, configured, partial, or application-authored.

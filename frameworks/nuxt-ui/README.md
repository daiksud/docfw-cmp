# Nuxt UI docs template — docfw-cmp

This is the Nuxt UI documentation-template implementation of
[`docfw-cmp`](https://github.com/daiksud/docfw-cmp). It keeps the official
template's central architecture—Nuxt UI, Nuxt Content, generated navigation,
ContentSearch, and a catch-all content page—while adding the comparison's
bilingual and GitHub Pages contracts.

## Stack and boundaries

- Nuxt 4 and Vue 3
- Nuxt UI 4.10 and its documentation components
- Nuxt Content 3.15 for Markdown/MDC, navigation, and local search data
- Nuxt Image 2, as used by the official template
- A local Mermaid component; Mermaid rendering is not part of the template

The official Nuxt UI docs template is an application template, not a distinct
site-generator package. It does not ship a complete documentation i18n setup,
so this sample implements explicit `content/en/` and `content/ja/` trees plus
a small path-preserving locale control inside the otherwise stock template
header. Search results are filtered to the active locale while retaining a
single Nuxt Content collection.

## Requirements

- [Bun](https://bun.sh/)

## Local use

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Open `http://localhost:3000/docfw-cmp/nuxt-ui/en/`.

```sh
bun run build
```

The static build is written to `.output/public`. Nitro receives the 38 shared
locale routes explicitly and emits each as `route/index.html`; the root page
chooses Japanese for a Japanese browser locale and English otherwise.

The deployed entry points are:

- <https://daiksud.github.io/docfw-cmp/nuxt-ui/>
- <https://daiksud.github.io/docfw-cmp/nuxt-ui/en/>
- <https://daiksud.github.io/docfw-cmp/nuxt-ui/ja/>

## What the sample demonstrates

All 15 comparison criteria have mirrored English and Japanese pages. The app
assembles Nuxt UI's header, responsive content navigation, table of contents,
previous/next links, color mode, and client-side `UContentSearch`. Nuxt Content
provides filesystem navigation, highlighted Markdown, and MDC; the MDC page
contains a live Vue counter. A project component renders Mermaid after
hydration. GitHub Alert blockquote syntax and MDX are reported as unsupported
instead of being attributed to the template.

## Directory map

```text
app/components/              # Header, footer, and content demos
app/layouts/docs.vue         # Sidebar documentation layout
app/pages/[...slug].vue      # Nuxt Content catch-all page
content/en/                  # 19 English documents
content/ja/                  # 19 Japanese mirror documents
public/assets/               # Stable copied asset fixture
content.config.ts            # Shared page collection
nuxt.config.ts               # Pages base and explicit prerender routes
```

## Implementation caveats

- Locale routing and UI strings are application code; they are not an
  end-to-end i18n feature supplied by the official template.
- Nuxt Content uses its Bun SQLite connector and every Nuxt CLI command is
  forced through `bun --bun`; no `better-sqlite3` native addon is installed or
  loaded.
- Mermaid SVGs require client JavaScript even though their pages are
  prerendered.
- Nuxt Image is available for explicit `<NuxtImg>` use, but the raw public SVG
  fixture does not prove resizing or format conversion.

The dated `/assessment/` pages distinguish hands-on observations from linked,
externally verifiable package and template facts.

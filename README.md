# docfw-cmp

`docfw-cmp` is a hands-on comparison of documentation-site frameworks. Rather
than a feature checklist alone, it publishes working, bilingual sample sites
that apply the same criteria to each framework.

**Live site:** https://daiksud.github.io/docfw-cmp/

## Implemented samples

| Framework | Foundation | Live sample | Source |
| --- | --- | --- | --- |
| [Nextra](https://nextra.site/) | Next.js | [English](https://daiksud.github.io/docfw-cmp/nextra/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/nextra/ja/) | [`frameworks/nextra`](./frameworks/nextra/) |
| [Fumadocs](https://www.fumadocs.dev/) | Next.js | [English](https://daiksud.github.io/docfw-cmp/fumadocs/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/fumadocs/ja/) | [`frameworks/fumadocs`](./frameworks/fumadocs/) |
| [Docus](https://docus.dev/) | Nuxt | [English](https://daiksud.github.io/docfw-cmp/docus/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/docus/ja/) | [`frameworks/docus`](./frameworks/docus/) |
| [Nuxt UI](https://docs-template.nuxt.dev/) | Nuxt | [English](https://daiksud.github.io/docfw-cmp/nuxt-ui/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/nuxt-ui/ja/) | [`frameworks/nuxt-ui`](./frameworks/nuxt-ui/) |
| [Starlight](https://starlight.astro.build/) | Astro | [English](https://daiksud.github.io/docfw-cmp/starlight/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/starlight/ja/) | [`frameworks/starlight`](./frameworks/starlight/) |
| [Docusaurus](https://docusaurus.io/) | React | [English](https://daiksud.github.io/docfw-cmp/docusaurus/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/docusaurus/ja/) | [`frameworks/docusaurus`](./frameworks/docusaurus/) |
| [VitePress](https://vitepress.dev/) | Vue and Vite | [English](https://daiksud.github.io/docfw-cmp/vitepress/en/) / [Japanese](https://daiksud.github.io/docfw-cmp/vitepress/ja/) | [`frameworks/vitepress`](./frameworks/vitepress/) |

Every sample is kept as close to its framework's stock output as possible: it
adds no navigation chrome the framework does not ship itself, so each site is
a plain documentation site rather than a customized one. Each also includes a
practical assessment page that separates hands-on observations from dated,
externally verifiable facts.

All seven samples intentionally publish the same directory-style route set.
For example, corresponding GFM pages include
`/docfw-cmp/nextra/en/criteria/gfm/` and
`/docfw-cmp/starlight/en/criteria/gfm/`; changing only the framework segment
switches between implementations while keeping the language and item fixed.

## Comparison criteria

Each sample covers the same criteria:

1. GFM compatibility, including GitHub-style alerts
2. Markdown extensions
3. MDX and MDC support
4. Mermaid support
5. Automatic sidebar generation
6. Local site search
7. Internationalization
8. Dark mode
9. Automatic image optimization
10. Static site generation
11. `docs` directory placement
12. Asset placement
13. Repository and directory complexity
14. Customization flexibility
15. Documentation richness

See [frameworks/README.md](./frameworks/README.md) for the full target list,
deployment conventions, and framework-specific links.

## Local development

[mise](https://mise.jdx.dev/) manages the repository tools and task entry
points. Every framework CLI and the local static preview run on Bun. Node.js is
installed only as the runtime for the pinned
[Playwright CLI](https://github.com/microsoft/playwright-cli), which is used
for browser-level verification. Install the pinned tools first:

```sh
mise install
```

The `mise` post-install hook also installs the matching project-local
Playwright skill under `.agents/skills/playwright-cli/`.

Register the repository-local [hk](https://github.com/jdx/hk) pre-commit hook:

```sh
mise exec -- hk install --mise
```

The hook runs `mise run build`; it only builds and verifies the static site,
and never starts a server.

| Command | Purpose |
| --- | --- |
| `mise run build` | Build all seven samples in parallel, then assemble a GitHub Pages-equivalent static tree. |
| `mise run serve` | Serve the existing static tree at `http://localhost:3000/`. |

In an interactive terminal, the build command shows one status spinner per
framework instead of streaming every framework log. A failed framework's full
log is printed after the dashboard; CI receives concise line-oriented status
updates without terminal control characters. Set `MISE_JOBS` to a positive
integer to change the default concurrency of four.

Run `mise run build` before `mise run serve`, and rebuild after changing site
sources. Open either of these URLs after starting the server:

- http://localhost:3000/ - local redirect to the project
- http://localhost:3000/docfw-cmp/ - GitHub Pages-equivalent repository base

The preview output is generated under `.local/pages/` and is not tracked.

To inspect a running preview in a real browser, use the project-scoped
Playwright CLI session:

```sh
mise exec -- playwright-cli open http://localhost:3000/docfw-cmp/docus/en/
mise exec -- playwright-cli console error
mise exec -- playwright-cli requests
mise exec -- playwright-cli close
```

## Project layout

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages build and deployment
├── .mise/tasks/                  # mise build and serve file tasks
├── frameworks/
│   ├── nextra/                   # Nextra sample application
│   ├── fumadocs/                 # Fumadocs sample application
│   ├── docus/                    # Docus sample application
│   ├── nuxt-ui/                  # Nuxt UI docs-template sample
│   ├── starlight/                # Starlight sample application
│   ├── docusaurus/               # Docusaurus sample application
│   └── vitepress/                # VitePress sample application
├── hk.pkl                        # hk pre-commit configuration
├── landing/                      # Static project hub
└── mise.toml                     # Pinned development tools
```

## Deployment

Pushes to `main` run the GitHub Actions workflow in
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). It builds
each implemented framework independently, combines their static output with
the `landing/` hub, and deploys the result to GitHub Pages under
`/docfw-cmp/`.

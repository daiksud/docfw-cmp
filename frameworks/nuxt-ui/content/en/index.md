---
title: Home
seo:
  title: Nuxt UI comparison
  description: A hands-on evaluation of the Nuxt UI documentation template against fifteen criteria.
---

::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
:hero-background

#title
Nuxt UI [comparison]{.text-primary}.

#description
A working bilingual site based on the official Nuxt UI docs template—not a feature checklist alone.

#links
  :::u-button
  ---
  to: /en/criteria/
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  Explore the criteria
  :::

  :::u-button
  ---
  icon: i-lucide-flask-conical
  color: neutral
  variant: outline
  size: xl
  to: /en/assessment/
  ---
  Read the assessment
  :::

#default
  :::prose-pre
  ---
  code: |
    export default defineNuxtConfig({
      modules: [
        '@nuxt/ui',
        '@nuxt/content'
      ],

      app: {
        baseURL: '/docfw-cmp/nuxt-ui/'
      }
    })
  filename: nuxt.config.ts
  ---

  ```ts [nuxt.config.ts]
  export default defineNuxtConfig({
    modules: [
      '@nuxt/ui',
      '@nuxt/content'
    ],

    app: {
      baseURL: '/docfw-cmp/nuxt-ui/'
    }
  })
  ```
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
Powered by Nuxt UI components

#links
  :::u-button
  ---
  color: neutral
  size: lg
  to: /en/criteria/
  trailing-icon: i-lucide-arrow-right
  variant: subtle
  ---
  Explore all criteria
  :::

#features
  :::u-page-feature
  ---
  icon: i-lucide-languages
  ---
  #title
  English and Japanese

  #description
  Authored locale trees keep the corresponding path when readers switch languages.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-search
  ---
  #title
  Built-in local search

  #description
  Nuxt UI ContentSearch uses generated content and requires no hosted search service.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-moon
  ---
  #title
  Light and dark modes

  #description
  The standard appearance control demonstrates both themes without a custom theme engine.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-panels-top-left
  ---
  #title
  Rich prose components

  #description
  Cards, callouts, tabs, code blocks, and demos appear inside the evaluated documentation.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-navigation
  ---
  #title
  Smart navigation

  #description
  Generated sidebars, previous and next links, and tables of contents stay in sync with files.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-accessibility
  ---
  #title
  Accessible interface

  #description
  Nuxt UI supplies keyboard-aware controls and responsive navigation primitives out of the box.
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
Enhanced with Nuxt Content

#links
  :::u-button
  ---
  color: neutral
  size: lg
  to: /en/assessment/
  trailing-icon: i-lucide-arrow-right
  variant: subtle
  ---
  Read the assessment
  :::

#features
  :::u-page-feature
  ---
  icon: i-lucide-rocket
  ---
  #title
  Static delivery

  #description
  Directory-style HTML is generated beneath an isolated base path for static hosting.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-list-checks
  ---
  #title
  Fifteen criteria

  #description
  Each capability has its own page with a working example and implementation notes.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-flask-conical
  ---
  #title
  Practical assessment

  #description
  Conclusions come from building this site, with dated facts separated from project opinions.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  ---
  #title
  Reproducible locally

  #description
  The install, development, and production build commands are documented in one short guide.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-files
  ---
  #title
  File-based routing

  #description
  Parallel content folders become predictable English and Japanese documentation URLs.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-git-branch
  ---
  #title
  Repository-owned content

  #description
  Pages, components, configuration, and build evidence all live beside the project source.
  :::
::

::u-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::u-page-c-t-a
  ---
  links:
    - label: Start comparing
      to: '/en/criteria/'
      trailingIcon: i-lucide-arrow-right
    - label: Run locally
      to: '/en/running-locally/'
      variant: subtle
      icon: i-lucide-terminal
  title: Ready to evaluate Nuxt UI?
  description: Follow the same path from working criteria to practical conclusions and a reproducible local build.
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::

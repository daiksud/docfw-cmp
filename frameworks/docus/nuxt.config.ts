export default defineNuxtConfig({
  extends: ['docus'],
  compatibilityDate: '2026-07-19',
  app: {
    baseURL: '/docfw-cmp/docus/'
  },
  modules: ['@nuxtjs/i18n'],
  hooks: {
    'pages:resolved': (pages) => {
      // Docus adds this landing route after the project pages are scanned.
      // Normalize it before Nuxt i18n creates the locale-prefixed variants.
      const landingPage = pages.find(page => page.name === 'lang-index')
      if (landingPage) {
        landingPage.path = '/'
      }
    }
  },
  content: {
    experimental: {
      // Build with Bun's built-in SQLite adapter. Docus defaults this to the
      // Node-only connector in its layer, so override it for the Bun runtime.
      sqliteConnector: 'bun'
    }
  },
  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix',
    detectBrowserLanguage: false,
    baseUrl: 'https://daiksud.github.io',
    // Docus already declares its catch-all page as [[lang]]/[...slug].
    // Tell Nuxt i18n which part is the localized content path so it does not
    // add a second optional language parameter (for example /en/:lang?).
    customRoutes: 'config',
    pages: {
      'lang-index': {
        en: '/',
        ja: '/'
      },
      'lang-slug': {
        en: '/[...slug]',
        ja: '/[...slug]'
      }
    },
    locales: [
      { code: 'en', name: 'English' },
      { code: 'ja', name: '日本語' }
    ]
  },
  nitro: {
    preset: 'static',
    prerender: {
      // Docus's locale-aware landing and docs queries share request-scoped
      // state during prerendering. Serial rendering avoids cross-locale 404s
      // when the full comparison build runs several framework tasks at once.
      concurrency: 1,
      // Links include the final GitHub Pages base path, while Nitro's route
      // renderer receives app-relative paths. Enumerate the shared contract
      // explicitly so the crawler does not mistake the deployment prefix for
      // an application route.
      crawlLinks: false,
      failOnError: true,
      autoSubfolderIndex: true,
      routes: [
        ...['en', 'ja'].flatMap(locale => [
          `/${locale}/`,
          `/${locale}/assessment/`,
          `/${locale}/running-locally/`,
          `/${locale}/criteria/`,
          ...[
            'gfm',
            'markdown-extensions',
            'mdx-mdc',
            'mermaid',
            'sidebar-generation',
            'search',
            'i18n',
            'dark-mode',
            'image-optimization',
            'asset-placement',
            'ssg',
            'docs-directory',
            'repo-complexity',
            'customization',
            'documentation-richness'
          ].map(slug => `/${locale}/criteria/${slug}/`)
        ])
      ]
    }
  },
  mcp: {
    enabled: false
  },
  robots: false,
  site: {
    url: 'https://daiksud.github.io',
    name: 'Docus — docfw-cmp'
  },
  llms: {
    domain: 'https://daiksud.github.io/docfw-cmp/docus',
    contentRawMarkdown: false
  }
})

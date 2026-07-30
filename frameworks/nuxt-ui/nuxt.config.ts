const criteria = [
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
]

export default defineNuxtConfig({
  compatibilityDate: '2026-07-19',
  modules: ['@nuxt/image', '@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: '/docfw-cmp/nuxt-ui/'
  },
  content: {
    experimental: {
      sqliteConnector: 'bun'
    },
    build: {
      markdown: {
        toc: {
          depth: 3,
          searchDepth: 3
        }
      }
    }
  },
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: false,
      failOnError: true,
      autoSubfolderIndex: true,
      routes: [
        '/',
        ...['en', 'ja'].flatMap(locale => [
          `/${locale}/`,
          `/${locale}/assessment/`,
          `/${locale}/running-locally/`,
          `/${locale}/criteria/`,
          ...criteria.map(slug => `/${locale}/criteria/${slug}/`)
        ])
      ]
    }
  }
})

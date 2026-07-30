export default defineAppConfig({
  docus: {
    locale: 'en',
    colorMode: ''
  },
  seo: {
    title: 'Docus',
    titleTemplate: '%s — Docus',
    description: 'A bilingual documentation sample built with the stock Docus starter.'
  },
  header: {
    title: 'Docus',
    logo: {
      light: '',
      dark: '',
      alt: 'Docus'
    }
  },
  search: {
    fts: false
  },
  github: {
    owner: 'daiksud',
    name: 'docfw-cmp',
    url: 'https://github.com/daiksud/docfw-cmp',
    branch: 'main',
    rootDir: 'frameworks/docus'
  },
  socials: {},
  assistant: {
    floatingInput: false,
    explainWithAi: false
  },
  ui: {
    colors: {
      primary: 'emerald',
      neutral: 'slate'
    }
  }
})

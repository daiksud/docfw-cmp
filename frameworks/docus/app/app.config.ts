export default defineAppConfig({
  docus: {
    locale: 'en',
    colorMode: ''
  },
  seo: {
    title: 'Docus — docfw-cmp',
    titleTemplate: '%s — Docus — docfw-cmp',
    description: 'A bilingual, hands-on Docus documentation-framework comparison.'
  },
  header: {
    title: 'docfw-cmp',
    logo: {
      light: '',
      dark: '',
      alt: 'docfw-cmp'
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
  toc: {
    title: 'On this page',
    bottom: {
      title: 'Docus resources',
      links: [
        {
          icon: 'i-lucide-book-open',
          label: 'Docus documentation',
          to: 'https://docus.dev/',
          target: '_blank'
        }
      ]
    }
  },
  assistant: {
    floatingInput: false,
    explainWithAi: false
  },
  ui: {
    colors: {
      primary: 'emerald',
      neutral: 'slate'
    },
    pageHero: {
      slots: {
        title: 'font-semibold sm:text-6xl',
        container: '!pb-0'
      }
    },
    pageCard: {
      slots: {
        container: 'lg:flex min-w-0',
        wrapper: 'flex-none'
      }
    }
  }
})

import {themes as prismThemes} from 'prism-react-renderer'

if (!process.versions.bun) {
  throw new Error('The Docusaurus CLI must run with Bun.')
}

const siteBaseUrl = '/docfw-cmp/docusaurus/'

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Docusaurus — docfw-cmp',
  tagline: 'A bilingual, hands-on documentation framework comparison.',
  url: 'https://daiksud.github.io',
  baseUrl: siteBaseUrl,
  trailingSlash: true,
  organizationName: 'daiksud',
  projectName: 'docfw-cmp',
  onBrokenLinks: 'throw',
  onDuplicateRoutes: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
        baseUrl: `${siteBaseUrl}en/`,
      },
      ja: {
        label: '日本語',
        htmlLang: 'ja-JP',
        baseUrl: `${siteBaseUrl}ja/`,
      },
    },
  },

  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.mjs',
          breadcrumbs: true,
          editUrl:
            'https://github.com/daiksud/docfw-cmp/edit/main/frameworks/docusaurus/',
          editLocalizedFiles: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: false,
      },
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      './plugins/search-local-no-page.mjs',
      {
        hashed: 'filename',
        language: ['en', 'ja'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: '/',
        docsDir: [
          'docs',
          'i18n/ja/docusaurus-plugin-content-docs/current',
        ],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits: 8,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'docfw-cmp',
      logo: {
        alt: 'docfw-cmp',
        src: 'img/mark.svg',
        href: '/docfw-cmp/',
        target: '_self',
        width: 24,
        height: 24,
      },
      items: [
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          href: 'https://github.com/daiksud/docfw-cmp/tree/main/frameworks/docusaurus',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
  },
}

export default config

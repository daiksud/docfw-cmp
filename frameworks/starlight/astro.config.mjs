import starlight from '@astrojs/starlight'
import { unified } from '@astrojs/markdown-remark'
import { defineConfig } from 'astro/config'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

if (!process.versions.bun) {
  throw new Error('The Starlight CLI must run with Bun.')
}

export default defineConfig({
  site: 'https://daiksud.github.io',
  base: '/docfw-cmp/starlight',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex]
    })
  },
  integrations: [
    starlight({
      title: {
        en: 'Starlight — docfw-cmp',
        ja: 'Starlight — docfw-cmp'
      },
      description:
        'Starlight evaluation for the docfw-cmp document framework comparison project.',
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' }
      },
      sidebar: [
        { slug: '' },
        { slug: 'assessment' },
        { slug: 'running-locally' },
        {
          label: 'Comparison Criteria',
          translations: { ja: '比較の観点' },
          items: [{ autogenerate: { directory: 'criteria' } }]
        }
      ],
      pagefind: true,
      lastUpdated: true,
      editLink: {
        baseUrl:
          'https://github.com/daiksud/docfw-cmp/edit/main/frameworks/starlight/'
      },
      social: [
        {
          icon: 'link',
          label: 'docfw-cmp project hub',
          href: '/docfw-cmp/'
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/daiksud/docfw-cmp/tree/main/frameworks/starlight'
        }
      ],
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      favicon: '/favicon.svg'
    })
  ]
})

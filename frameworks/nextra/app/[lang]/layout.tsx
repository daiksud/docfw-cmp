import type { Metadata } from 'next'
import { Footer, Layout, LocaleSwitch, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import type { FC, ReactNode } from 'react'
import { getDictionary } from '../_dictionaries/get-dictionary'
import { getDirection } from '../_dictionaries/i18n-config'
import 'nextra-theme-docs/style.css'
import 'katex/dist/katex.css'
import '../globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Nextra — Document Framework Comparison',
    template: '%s | Nextra docfw-cmp'
  },
  description:
    'Nextra evaluation for the docfw-cmp document framework comparison project.'
}

const docsRepositoryBase =
  'https://github.com/daiksud/docfw-cmp/tree/main/frameworks/nextra'

type LayoutProps = Readonly<{
  children: ReactNode
  params: Promise<{ lang: string }>
}>

const RootLayout: FC<LayoutProps> = async ({ children, params }) => {
  const { lang } = await params
  const dictionary = await getDictionary(lang)
  const pageMap = await getPageMap(`/${lang}`)

  const navbar = (
    <Navbar logo={<b>Nextra</b>} projectLink={docsRepositoryBase}>
      <LocaleSwitch />
    </Navbar>
  )

  const footer = (
    <Footer>MIT {new Date().getFullYear()} © docfw-cmp.</Footer>
  )

  return (
    <html lang={lang} dir={getDirection(lang)} suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          editLink={dictionary.editPage}
          docsRepositoryBase={docsRepositoryBase}
          search={
            <Search
              placeholder={dictionary.search.placeholder}
              emptyResult={dictionary.search.emptyResult}
              errorText={dictionary.search.errorText}
              loading={dictionary.search.loading}
            />
          }
          i18n={[
            { locale: 'en', name: 'English' },
            { locale: 'ja', name: '日本語' }
          ]}
          sidebar={{ defaultMenuCollapseLevel: 1, autoCollapse: true }}
          toc={{ title: dictionary.tocTitle, backToTop: dictionary.backToTop }}
          themeSwitch={{
            dark: dictionary.dark,
            light: dictionary.light,
            system: dictionary.system
          }}
          pageMap={pageMap}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}

export default RootLayout

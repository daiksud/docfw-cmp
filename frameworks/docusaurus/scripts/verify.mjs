import {readFile, readdir, stat} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

if (!process.versions.bun) {
  throw new Error('The Docusaurus verifier must run with Bun.')
}

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const frameworkBase = '/docfw-cmp/docusaurus/'
const locales = ['en', 'ja']

function fail(message) {
  throw new Error(message)
}

async function filesUnder(root) {
  const entries = await readdir(root, {withFileTypes: true})
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(root, entry.name)
      return entry.isDirectory() ? filesUnder(entryPath) : [entryPath]
    }),
  )
  return nested.flat()
}

function relativeFrom(root, file) {
  return path.relative(root, file).split(path.sep).join('/')
}

async function sourceRoutes(root) {
  const files = (await filesUnder(root)).filter((file) => /\.mdx?$/.test(file))
  return files
    .map((file) => relativeFrom(root, file).replace(/\.mdx?$/, ''))
    .map((route) =>
      route === 'index'
        ? '/'
        : `/${route.replace(/\/index$/, '')}/`.replace(/\/+/g, '/'),
    )
    .sort()
}

async function builtRoutes(root) {
  const files = await filesUnder(root)
  const htmlFiles = files.filter((file) => file.endsWith('.html'))
  const unexpected = htmlFiles.filter((file) => path.basename(file) !== 'index.html')
  if (unexpected.length > 0) {
    fail(`Non-directory HTML output: ${unexpected.join(', ')}`)
  }

  return htmlFiles
    .map((file) => relativeFrom(root, file))
    .map((route) => `/${route.slice(0, -'index.html'.length)}`)
    .sort()
}

function assertSame(actual, expected, label) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail(
      `${label} differs.\nExpected:\n${expected.join('\n')}\nActual:\n${actual.join('\n')}`,
    )
  }
}

const englishSourceRoot = path.join(projectRoot, 'docs')
const japaneseSourceRoot = path.join(
  projectRoot,
  'i18n/ja/docusaurus-plugin-content-docs/current',
)
const buildRoot = path.join(projectRoot, 'build')

const englishSourceRoutes = await sourceRoutes(englishSourceRoot)
const japaneseSourceRoutes = await sourceRoutes(japaneseSourceRoot)
assertSame(japaneseSourceRoutes, englishSourceRoutes, 'English/Japanese source routes')

if (englishSourceRoutes.length !== 19) {
  fail(`Expected 19 source routes per locale, found ${englishSourceRoutes.length}`)
}

for (const locale of locales) {
  const localeRoot = path.join(buildRoot, locale)
  const routes = await builtRoutes(localeRoot)
  assertSame(routes, englishSourceRoutes, `${locale} built routes`)

  if (routes.length !== 19) {
    fail(`Expected 19 ${locale} built routes, found ${routes.length}`)
  }

  const files = await filesUnder(localeRoot)
  const searchIndexes = files.filter(
    (file) =>
      path.dirname(file) === localeRoot &&
      /^search-index-[a-f0-9]+\.json$/.test(path.basename(file)),
  )
  if (searchIndexes.length !== 1) {
    fail(`Expected one ${locale} search index, found ${searchIndexes.length}`)
  }

  const searchData = JSON.parse(await readFile(searchIndexes[0], 'utf8'))
  const indexedPages = [
    ...new Set(
      searchData.flatMap((part) =>
        part.documents
          .filter((document) => document.p == null)
          .map((document) => document.u),
      ),
    ),
  ].sort()
  const expectedIndexedPages = englishSourceRoutes
    .map((route) => `${frameworkBase}${locale}${route}`)
    .sort()
  assertSame(indexedPages, expectedIndexedPages, `${locale} search-index pages`)

  if (await stat(path.join(localeRoot, 'search')).catch(() => null)) {
    fail(`Unexpected standalone ${locale}/search/ route`)
  }

  const otherLocale = locale === 'en' ? 'ja' : 'en'
  for (const route of routes) {
    const htmlPath = path.join(
      localeRoot,
      route === '/' ? 'index.html' : route.slice(1),
      route === '/' ? '' : 'index.html',
    )
    const html = await readFile(htmlPath, 'utf8')

    if (html.includes('href="/docfw-cmp/"')) {
      fail(`Unexpected project-hub link in ${htmlPath}`)
    }

    const localePeer = `${frameworkBase}${otherLocale}${route}`
    if (!html.includes(`href="${localePeer}"`)) {
      fail(`Missing locale counterpart ${localePeer} in ${htmlPath}`)
    }

    if (/\/docfw-cmp\/docusaurus\/(?:en\/en|ja\/ja)\//.test(html)) {
      fail(`Duplicated locale segment in ${htmlPath}`)
    }

    if (/href="\/docfw-cmp\/docusaurus\/(?:en|ja)\/[^"#?]*\.html/.test(html)) {
      fail(`Noncanonical .html documentation link in ${htmlPath}`)
    }
  }
}

const selector = await readFile(path.join(buildRoot, 'index.html'), 'utf8')
for (const required of ['navigator.language', "'./en/'", "'./ja/'"]) {
  if (!selector.includes(required)) {
    fail(`Root locale selector is missing ${required}`)
  }
}

console.log('Verified 38 mirrored Docusaurus routes and two local search indexes.')

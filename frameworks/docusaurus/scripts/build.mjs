import {mkdir, rename, rm, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

if (!process.versions.bun) {
  throw new Error('The Docusaurus build wrapper must run with Bun.')
}

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const executable = fileURLToPath(
  new URL('../node_modules/.bin/docusaurus', import.meta.url),
)

const buildDirectory = new URL('../build/', import.meta.url)
const temporaryDirectory = new URL('../.locale-build/', import.meta.url)

await rm(buildDirectory, {recursive: true, force: true})
await rm(temporaryDirectory, {recursive: true, force: true})
await mkdir(buildDirectory, {recursive: true})

for (const locale of ['en', 'ja']) {
  const temporaryOutput = `.locale-build/${locale}`
  const result = Bun.spawnSync(
    [
      process.execPath,
      '--bun',
      executable,
      'build',
      '--locale',
      locale,
      '--out-dir',
      temporaryOutput,
    ],
    {
      cwd: projectRoot,
      // Webpack's persistent cache records an invalid optional `ws`
      // resolution when Docusaurus runs under Bun. The locale builds are
      // independent, so disable only that cache instead of carrying a noisy,
      // unusable cache between them.
      env: {...process.env, DOCUSAURUS_NO_PERSISTENT_CACHE: 'true'},
      stderr: 'inherit',
      stdout: 'inherit',
    },
  )

  if (result.exitCode !== 0) {
    process.exit(result.exitCode ?? 1)
  }

  // An explicit localeConfigs.*.baseUrl makes Docusaurus append the locale to
  // outDir even for a single-locale build. Normalize that generated nesting to
  // the repository's build/{en,ja}/ deployment contract.
  await rename(
    new URL(`../${temporaryOutput}/${locale}/`, import.meta.url),
    new URL(`../build/${locale}/`, import.meta.url),
  )

  // Per-locale 404 files are not deployable as the Pages-wide fallback and do
  // not belong to the mirrored documentation route set.
  await rm(new URL(`../build/${locale}/404.html`, import.meta.url), {
    force: true,
  })
}

await rm(temporaryDirectory, {recursive: true, force: true})
await writeFile(
  new URL('../build/index.html', import.meta.url),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Docusaurus — docfw-cmp</title>
    <style>
      body { color: #1c1e21; font: 1rem/1.6 system-ui, sans-serif; margin: 3rem auto; max-width: 42rem; padding: 0 1rem; }
      a { color: #2456a6; }
    </style>
  </head>
  <body>
    <main>
      <h1>Docusaurus — docfw-cmp</h1>
      <p id="redirect-status" aria-live="polite">Choose a language / 言語を選択してください。</p>
      <ul>
        <li><a href="./en/">English</a></li>
        <li><a href="./ja/">日本語</a></li>
      </ul>
    </main>
    <script>
      (function () {
        var isJapanese = /^ja(?:-|$)/i.test(navigator.language || '')
        var destination = isJapanese ? './ja/' : './en/'
        document.documentElement.lang = isJapanese ? 'ja' : 'en'
        window.location.replace(destination)
      })()
    </script>
  </body>
</html>
`,
  'utf8',
)

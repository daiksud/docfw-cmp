import {stat} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

if (!process.versions.bun) {
  throw new Error('The Docusaurus preview server must run with Bun.')
}

const sitePrefix = '/docfw-cmp/docusaurus/'
const buildRoot = path.resolve(fileURLToPath(new URL('../build/', import.meta.url)))
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)

const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'],
])

function textResponse(status, message) {
  return new Response(message, {
    status,
    headers: {'content-type': 'text/plain; charset=utf-8'},
  })
}

const server = Bun.serve({
  hostname: host,
  port,
  async fetch(request) {
    try {
      const requestUrl = new URL(request.url)

      if (requestUrl.pathname === sitePrefix.slice(0, -1)) {
        return new Response(null, {
          status: 308,
          headers: {location: sitePrefix},
        })
      }

      if (!requestUrl.pathname.startsWith(sitePrefix)) {
        return textResponse(404, 'Not found')
      }

      const relativePath = decodeURIComponent(
        requestUrl.pathname.slice(sitePrefix.length),
      )
      let filePath = path.resolve(buildRoot, relativePath || 'index.html')

      if (
        filePath !== buildRoot &&
        !filePath.startsWith(`${buildRoot}${path.sep}`)
      ) {
        return textResponse(403, 'Forbidden')
      }

      let fileStat = await stat(filePath)
      if (fileStat.isDirectory()) {
        filePath = path.join(filePath, 'index.html')
        fileStat = await stat(filePath)
      }

      if (!fileStat.isFile()) {
        return textResponse(404, 'Not found')
      }

      return new Response(Bun.file(filePath), {
        headers: {
          'content-length': String(fileStat.size),
          'content-type':
            contentTypes.get(path.extname(filePath)) ??
            'application/octet-stream',
        },
      })
    } catch (error) {
      if (error?.code === 'ENOENT') {
        return textResponse(404, 'Not found')
      }

      return textResponse(500, 'Internal server error')
    }
  },
})

console.log(`Serving http://${host}:${server.port}${sitePrefix}`)

const root = `${import.meta.dir}/../.local/pages`
const hostname = Bun.env.HOST ?? '127.0.0.1'
const port = Number.parseInt(Bun.env.PORT ?? '3000', 10)

function safeRelativePath(pathname: string): string | undefined {
  let decoded: string

  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return undefined
  }

  const segments = decoded.split('/').filter(Boolean)
  if (segments.some(segment => segment === '.' || segment === '..' || segment.includes('\0'))) {
    return undefined
  }

  return segments.join('/')
}

function fileResponse(file: ReturnType<typeof Bun.file>, method: string, headers?: HeadersInit) {
  const responseHeaders = new Headers(headers)
  if (!responseHeaders.has('content-type') && file.type) {
    responseHeaders.set('content-type', file.type)
  }

  return new Response(method === 'HEAD' ? null : file, { headers: responseHeaders })
}

const server = Bun.serve({
  hostname,
  port,
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed\n', {
        status: 405,
        headers: { Allow: 'GET, HEAD' }
      })
    }

    const url = new URL(request.url)
    const relative = safeRelativePath(url.pathname)
    if (relative === undefined) return new Response('Bad request\n', { status: 400 })

    const directoryIndex = Bun.file(`${root}/${relative ? `${relative}/` : ''}index.html`)
    if (await directoryIndex.exists()) {
      if (!url.pathname.endsWith('/')) {
        url.pathname = `${url.pathname}/`
        return Response.redirect(url, 308)
      }

      return fileResponse(directoryIndex, request.method)
    }

    const file = Bun.file(`${root}/${relative}`)
    if (await file.exists()) {
      const headers = relative.endsWith('/api/search')
        ? { 'content-type': 'application/json; charset=utf-8' }
        : undefined
      return fileResponse(file, request.method, headers)
    }

    return new Response('Not found\n', { status: 404 })
  }
})

console.log(`docfw-cmp preview: http://${server.hostname}:${server.port}/docfw-cmp/`)

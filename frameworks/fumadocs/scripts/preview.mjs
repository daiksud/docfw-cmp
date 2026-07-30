const basePath = '/docfw-cmp/fumadocs';
const outputRoot = `${import.meta.dir}/../out`;
const hostname = Bun.env.HOST ?? '127.0.0.1';
const port = Number.parseInt(Bun.env.PORT ?? '3000', 10);

function outputFile(relativePath) {
  return Bun.file(`${outputRoot}/${relativePath}`);
}

async function notFound() {
  const page = outputFile('404.html');

  return new Response((await page.exists()) ? page : 'Not Found', {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}

const server = Bun.serve({
  hostname,
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === basePath) {
      return Response.redirect(`${url.origin}${basePath}/${url.search}`, 308);
    }

    if (!url.pathname.startsWith(`${basePath}/`)) return notFound();

    let relativePath;
    try {
      relativePath = decodeURIComponent(
        url.pathname.slice(basePath.length + 1),
      );
    } catch {
      return notFound();
    }

    const segments = relativePath.split('/');
    if (
      relativePath.startsWith('/') ||
      relativePath.includes('\\') ||
      segments.some((segment) => segment === '.' || segment === '..')
    ) {
      return notFound();
    }

    if (relativePath === '' || relativePath.endsWith('/')) {
      const page = outputFile(`${relativePath}index.html`);
      return (await page.exists()) ? new Response(page) : notFound();
    }

    const file = outputFile(relativePath);
    if (await file.exists()) {
      const headers =
        relativePath === 'api/search'
          ? { 'content-type': 'application/json; charset=utf-8' }
          : undefined;
      return new Response(file, { headers });
    }

    const directoryIndex = outputFile(`${relativePath}/index.html`);
    if (await directoryIndex.exists()) {
      return Response.redirect(
        `${url.origin}${url.pathname}/${url.search}`,
        308,
      );
    }

    return notFound();
  },
});

console.log(`Fumadocs static preview: ${server.url}${basePath.slice(1)}/`);

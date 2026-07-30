export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    html.head = html.head.map(part => part.replace(
      'rel="icon" href="/favicon.ico"',
      'rel="icon" type="image/svg+xml" href="/docfw-cmp/docus/favicon.svg"'
    ))
  })
})

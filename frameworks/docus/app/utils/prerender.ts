/**
 * Docus always asks Nitro to prerender a raw Markdown twin for every docs page.
 * This comparison keeps the rendered pages and llms files, but deliberately
 * disables those raw endpoints via `llms.contentRawMarkdown: false`.
 *
 * Project auto-imports take precedence over the Docus layer, so this no-op
 * suppresses only the stale raw-route hint without patching the dependency.
 */
export const addPrerenderPath = (_path: string) => {}

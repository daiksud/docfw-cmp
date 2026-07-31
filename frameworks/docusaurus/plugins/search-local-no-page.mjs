import searchLocal, {
  validateOptions,
} from '@easyops-cn/docusaurus-search-local'

export {validateOptions}

// The upstream theme always adds a standalone /search/ page. docfw-cmp's
// comparison contract permits only the 19 mirrored documentation routes per
// locale, so retain its navbar UI, generated Lunr index, and post-build work
// while omitting that one additional route.
export default function searchLocalNoPage(context, options) {
  const theme = searchLocal(context, options)

  return {
    ...theme,
    async contentLoaded() {},
  }
}

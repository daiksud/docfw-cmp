import type { MaybeRefOrGetter } from 'vue'
import { joinURL, withoutTrailingSlash } from 'ufo'

interface BreadcrumbItem {
  title: string
  path: string
}

interface UseSeoOptions {
  title: MaybeRefOrGetter<string | undefined>
  description: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'article'>
  ogImage?: MaybeRefOrGetter<string | undefined>
  publishedAt?: MaybeRefOrGetter<string | undefined>
  modifiedAt?: MaybeRefOrGetter<string | undefined>
  breadcrumbs?: MaybeRefOrGetter<BreadcrumbItem[] | undefined>
}

/**
 * Docus's layer composable joins canonical URLs directly to site.url. That
 * drops Nuxt's app.baseURL on project sites such as GitHub Pages. This local
 * layer override keeps the upstream metadata behavior while including the
 * configured deployment base in canonical, hreflang, and structured data.
 */
export function useSeo(options: UseSeoOptions) {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()
  const site = useSiteConfig()
  const { locale, locales, isEnabled: isI18nEnabled, switchLocalePath } = useDocusI18n()

  const title = computed(() => toValue(options.title))
  const description = computed(() => toValue(options.description))
  const type = computed(() => toValue(options.type) || 'article')
  const ogImage = computed(() => toValue(options.ogImage))
  const publishedAt = computed(() => toValue(options.publishedAt))
  const modifiedAt = computed(() => toValue(options.modifiedAt))
  const breadcrumbs = computed(() => toValue(options.breadcrumbs))
  const baseUrl = computed(() => site.url
    ? withoutTrailingSlash(joinURL(site.url, runtimeConfig.app.baseURL))
    : '')
  const canonicalUrl = computed(() => baseUrl.value
    ? joinURL(baseUrl.value, route.path)
    : undefined)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: canonicalUrl,
    ogLocale: computed(() => isI18nEnabled.value ? locale.value : undefined)
  })

  useHead({
    link: computed(() => {
      const links: Array<{ rel: string, href?: string, hreflang?: string }> = []

      if (canonicalUrl.value) {
        links.push({ rel: 'canonical', href: canonicalUrl.value })
      }

      if (isI18nEnabled.value && baseUrl.value) {
        for (const loc of locales) {
          const localePath = switchLocalePath(loc.code)
          if (localePath) {
            links.push({
              rel: 'alternate',
              hreflang: loc.code,
              href: joinURL(baseUrl.value, localePath)
            })
          }
        }

        const defaultLocalePath = switchLocalePath(locales[0]?.code || 'en')
        if (defaultLocalePath) {
          links.push({
            rel: 'alternate',
            hreflang: 'x-default',
            href: joinURL(baseUrl.value, defaultLocalePath)
          })
        }
      }

      return links
    })
  })

  if (ogImage.value) {
    useSeoMeta({
      ogImage: ogImage.value,
      twitterImage: ogImage.value
    })
  }

  useHead({
    script: computed(() => {
      const scripts: Array<{ type: string, innerHTML: string }> = []
      if (!baseUrl.value || !title.value) return scripts

      const pageUrl = joinURL(baseUrl.value, route.path)

      if (type.value === 'article') {
        const articleSchema: Record<string, unknown> = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title.value,
          description: description.value,
          url: pageUrl,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl
          }
        }

        if (publishedAt.value) articleSchema.datePublished = publishedAt.value
        if (modifiedAt.value) articleSchema.dateModified = modifiedAt.value
        if (site.name) {
          articleSchema.publisher = {
            '@type': 'Organization',
            name: site.name
          }
        }

        scripts.push({
          type: 'application/ld+json',
          innerHTML: JSON.stringify(articleSchema)
        })
      }

      if (type.value === 'website') {
        scripts.push({
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: site.name || title.value,
            description: description.value,
            url: baseUrl.value
          })
        })
      }

      if (breadcrumbs.value?.length) {
        scripts.push({
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.value.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.title,
              item: joinURL(baseUrl.value, item.path)
            }))
          })
        })
      }

      return scripts
    })
  })
}

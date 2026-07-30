<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const locale = computed<'en' | 'ja'>(() => route.path.startsWith('/ja') ? 'ja' : 'en')

const { data: navigation } = await useAsyncData('navigation', () =>
  queryCollectionNavigation('docs')
)
const { data: searchFiles } = useLazyAsyncData('search', () =>
  queryCollectionSearchSections('docs'),
  { server: false }
)
const localizedSearchFiles = computed(() => (searchFiles.value || []).filter(section =>
  section.id === `/${locale.value}` || section.id.startsWith(`/${locale.value}/`)
))

const routeOrder = [
  '',
  'assessment',
  'running-locally',
  'criteria',
  'criteria/gfm',
  'criteria/markdown-extensions',
  'criteria/mdx-mdc',
  'criteria/mermaid',
  'criteria/sidebar-generation',
  'criteria/search',
  'criteria/i18n',
  'criteria/dark-mode',
  'criteria/image-optimization',
  'criteria/asset-placement',
  'criteria/ssg',
  'criteria/docs-directory',
  'criteria/repo-complexity',
  'criteria/customization',
  'criteria/documentation-richness'
]

function normalizedNavigation(items: ContentNavigationItem[]): ContentNavigationItem[] {
  return [...items]
    .sort((a, b) => {
      const aPath = a.path.replace(/^\/(en|ja)\/?/, '').replace(/\/$/, '')
      const bPath = b.path.replace(/^\/(en|ja)\/?/, '').replace(/\/$/, '')
      return routeOrder.indexOf(aPath) - routeOrder.indexOf(bPath)
    })
    .map(item => ({
      ...item,
      path: `${item.path.replace(/\/$/, '')}/`,
      children: item.children ? normalizedNavigation(item.children) : undefined
    }))
}

const localizedNavigation = computed<ContentNavigationItem[]>(() => {
  const root = navigation.value?.find(item => item.path === `/${locale.value}`)
  return normalizedNavigation(root?.children || (root ? [root] : []))
})

provide('locale', locale)
provide('navigation', localizedNavigation)

useHead(() => ({
  htmlAttrs: { lang: locale.value === 'ja' ? 'ja-JP' : 'en-US' },
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
}))
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />
    <AppHeader />
    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <AppFooter />

    <ClientOnly>
      <LazyUContentSearch
        :files="localizedSearchFiles"
        :navigation="localizedNavigation"
      />
    </ClientOnly>
  </UApp>
</template>

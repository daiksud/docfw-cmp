<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'

definePageMeta({ layout: 'docs' })

const route = useRoute()
const locale = inject<ComputedRef<'en' | 'ja'>>('locale')!
const navigation = inject<ComputedRef<ContentNavigationItem[]>>('navigation')!
const { toc } = useAppConfig()

const { data: page } = await useAsyncData(route.path, () =>
  queryCollection('docs').path(route.path.replace(/\/$/, '') || '/').first()
)
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () =>
  queryCollectionItemSurroundings('docs', page.value!.path, {
    fields: ['description']
  }).where('path', 'LIKE', `/${locale.value}/%`)
)

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description
const headline = computed(() => findPageHeadline(navigation.value, page.value?.path))
const isHome = computed(() => page.value?.path === `/${locale.value}`)

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
</script>

<template>
  <ContentRenderer
    v-if="page && isHome"
    :value="page"
    :prose="false"
  />

  <UPage v-else-if="page">
    <UPageHeader
      :title="page.title"
      :description="page.description"
      :headline="headline"
    />

    <UPageBody>
      <ContentRenderer :value="page" />
      <USeparator v-if="surround?.length" />
      <UContentSurround :surround="surround" />
    </UPageBody>

    <template
      v-if="page.body?.toc?.links?.length"
      #right
    >
      <UContentToc
        :title="locale === 'ja' ? toc.ja : toc.en"
        :links="page.body.toc.links"
      />
    </template>
  </UPage>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const locale = inject<ComputedRef<'en' | 'ja'>>('locale')!
const navigation = inject<ComputedRef<ContentNavigationItem[]>>('navigation')!
const { header } = useAppConfig()

function counterpart(nextLocale: 'en' | 'ja') {
  const path = /^\/(?:en|ja)(?=\/|$)/.test(route.path)
    ? route.path.replace(/^\/(?:en|ja)(?=\/|$)/, `/${nextLocale}`)
    : `/${nextLocale}/`

  return {
    path,
    query: route.query,
    hash: route.hash
  }
}
</script>

<template>
  <UHeader
    :ui="{ center: 'flex-1' }"
    :to="header?.to || '/'"
  >
    <UContentSearchButton
      v-if="header?.search"
      :collapsed="false"
      class="w-full"
    />

    <template #title>
      <UColorModeImage
        v-if="header?.logo?.dark || header?.logo?.light"
        :light="header?.logo?.light"
        :dark="header?.logo?.dark"
        :alt="header?.logo?.alt"
        class="h-6 w-auto shrink-0"
      />

      <span v-else-if="header?.title">
        {{ header.title }}
      </span>
    </template>

    <template #right>
      <UContentSearchButton
        v-if="header?.search"
        class="lg:hidden"
      />
      <UButton
        class="whitespace-nowrap px-2"
        color="neutral"
        variant="ghost"
        :to="counterpart(locale === 'ja' ? 'en' : 'ja')"
        :aria-label="locale === 'ja' ? 'Switch to English' : '日本語に切り替え'"
      >
        {{ locale === 'ja' ? 'EN' : '日本語' }}
      </UButton>

      <UColorModeButton v-if="header?.colorMode" />

      <template v-if="header?.links">
        <UButton
          v-for="(link, index) of header.links"
          :key="index"
          v-bind="{ color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>

    <template #body>
      <UContentNavigation
        highlight
        :navigation="navigation"
      />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<ComputedRef<ContentNavigationItem[]>>('navigation')!
const route = useRoute()
const isHome = computed(() => /^\/(?:en|ja)\/?$/.test(route.path))
</script>

<template>
  <slot v-if="isHome" />

  <UContainer v-else>
    <UPage>
      <template #left>
        <UPageAside>
          <UContentNavigation
            highlight
            :navigation="navigation"
          />
        </UPageAside>
      </template>

      <slot />
    </UPage>
  </UContainer>
</template>

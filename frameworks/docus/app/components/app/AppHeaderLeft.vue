<script setup lang="ts">
const appConfig = useAppConfig()
const site = useSiteConfig()
const { localePath } = useDocusI18n()

const ariaLabel = appConfig.header?.title || site.name
</script>

<template>
  <!-- Local component shadowing the Docus layer's own AppHeaderLeft. It keeps
       the stock locale-aware home link and only adds an emphasized brand
       style, so the sample keeps one live example of the override mechanism. -->
  <NuxtLink
    :to="localePath('/')"
    :aria-label="ariaLabel"
    class="font-bold text-highlighted"
  >
    <AppHeaderLogo class="h-6 w-auto shrink-0" />
  </NuxtLink>
</template>

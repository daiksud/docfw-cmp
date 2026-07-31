<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
}>()

const appBase = useRuntimeConfig().app.baseURL
const resolvedSrc = computed(() => props.src.startsWith('/')
  ? `${appBase.replace(/\/$/, '')}${props.src}`
  : props.src)
</script>

<template>
  <img
    :src="resolvedSrc"
    :alt="alt"
    width="640"
    height="240"
    loading="lazy"
  >
</template>

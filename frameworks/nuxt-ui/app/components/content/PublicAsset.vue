<script setup lang="ts">
defineProps<{ src: string, alt: string }>()
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    width="640"
    height="240"
    loading="lazy"
  >
</template>

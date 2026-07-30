<script setup lang="ts">
const { locale } = useDocusI18n()

const label = computed(() => locale.value === 'ja' ? 'GitHub でソースを見る' : 'View source on GitHub')
</script>

<template>
  <UButton
    :label="label"
    icon="i-simple-icons-github"
    color="neutral"
    variant="soft"
    to="https://github.com/daiksud/docfw-cmp/tree/main/frameworks/docus/content"
    target="_blank"
  />
</template>

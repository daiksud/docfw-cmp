<script setup lang="ts">
onMounted(() => {
  const locale = navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'
  window.location.replace(`./${locale}/`)
})

useSeoMeta({
  title: 'Nuxt UI — docfw-cmp',
  description: 'Choose a language for the Nuxt UI comparison.'
})
</script>

<template>
  <UContainer class="py-24 text-center">
    <h1 class="text-3xl font-bold">Nuxt UI — docfw-cmp</h1>
    <p class="mt-4 text-muted">Selecting a language…</p>
    <p class="mt-6">
      <a href="./en/">English</a> /
      <a href="./ja/" lang="ja">日本語</a>
    </p>
  </UContainer>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ label?: string }>(), {
  label: 'Counter value'
})
const count = ref(0)
</script>

<template>
  <div class="feature-demo flex items-center gap-3">
    <span>{{ props.label }}: <strong>{{ count }}</strong></span>
    <UButton
      size="sm"
      @click="count++"
    >+1</UButton>
    <UButton
      size="sm"
      color="neutral"
      variant="outline"
      @click="count = 0"
    >Reset</UButton>
  </div>
</template>

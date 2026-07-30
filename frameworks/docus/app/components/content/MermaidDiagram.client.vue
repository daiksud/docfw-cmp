<script setup lang="ts">
import mermaid from 'mermaid'

const props = defineProps<{ code: string }>()
const diagram = ref<HTMLElement>()
const colorMode = useColorMode()

async function renderDiagram() {
  if (!diagram.value) return

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: colorMode.value === 'dark' ? 'dark' : 'neutral'
  })
  const id = `docus-mermaid-${Math.random().toString(36).slice(2)}`
  const { svg } = await mermaid.render(id, props.code)
  diagram.value.innerHTML = svg
}

onMounted(renderDiagram)
watch(() => colorMode.value, renderDiagram)
</script>

<template>
  <div
    ref="diagram"
    class="mermaid-demo"
    role="img"
    aria-label="Mermaid diagram"
  />
</template>

<script setup lang="ts">
import type { LegacyNode as Node } from '../domain/page'
const props = defineProps<{ node: Node }>()
const expanded = ref<number | null>(null)
const cards = computed(() => props.node.children.filter((child): child is Node => typeof child !== 'string' && child.attrs.class?.includes('card-wrapper')))
const text = (node: Node | string): string => typeof node === 'string' ? node : node.children.map(child => text(child)).join(' ')
const title = (node: Node) => {
  const heading = node.children.find((child): child is Node => typeof child !== 'string' && child.attrs.class?.includes('card-header'))
  return heading ? text(heading).trim() : ''
}
const answer = (node: Node) => {
  const content = node.children.find((child): child is Node => typeof child !== 'string' && child.attrs.class?.includes('card-expand'))
  return content ? text(content).trim() : ''
}
</script>

<template>
  <div :class="node.attrs.class">
    <div v-for="(card, index) in cards" :key="index" class="card-wrapper" :class="{ expand: expanded === index }">
      <div class="card-header"><button type="button" class="card-header-button" :aria-expanded="expanded === index" @click="expanded = expanded === index ? null : index"><span class="title">{{ title(card) }}</span><span class="right-icon-group" aria-hidden="true"><span class="normal-icon"><i class="jki jki-plus-light" /></span><span class="active-icon"><i class="jki jki-minus-light" /></span></span></button></div>
      <div v-if="expanded === index" class="card-expand"><div class="card-body"><p>{{ answer(card) }}</p></div></div>
    </div>
  </div>
</template>

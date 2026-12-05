<script setup lang="ts">
import type { LegacyNode } from '../domain/page'
import ContactForm from './ContactForm.vue'

const props = defineProps<{ node: LegacyNode | string }>()
const element = computed(() => typeof props.node === 'string' ? null : props.node)
const className = computed(() => element.value?.attrs.class ?? '')
const isForm = computed(() => className.value.includes('elementor-widget-metform'))
const attributes = computed(() => {
  if (!element.value) return {}
  const safe = { ...element.value.attrs }
  // No XML namespace or inline handlers can enter the Vue render tree.
  delete safe.xmlns
  return safe
})
</script>

<template>
  <template v-if="typeof node === 'string'">{{ node }}</template>
  <ContactForm v-else-if="isForm" />
  <component :is="element!.tag" v-else v-bind="attributes">
    <LegacyNode v-for="(child, index) in element!.children" :key="index" :node="child" />
  </component>
</template>

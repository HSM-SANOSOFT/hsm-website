<script setup lang="ts">
import type { LegacyNode } from '../domain/page'
import ContactForm from './ContactForm.vue'

const props = defineProps<{ node: LegacyNode | string; doctors?: import('../domain/doctor').Doctor[] }>()
const element = computed(() => typeof props.node === 'string' ? null : props.node)
const className = computed(() => element.value?.attrs.class ?? '')
const isForm = computed(() => element.value?.attrs['data-id'] === '480437f4' && className.value.includes('elementor-widget-metform'))
const isBmi = computed(() => element.value?.attrs['data-id'] === '78593aa' && className.value.includes('elementor-widget-metform'))
const isMap = computed(() => element.value?.attrs['data-id'] === '64ac3f4b' && className.value.includes('e-con'))
const isSearch = computed(() => className.value === 'shopengine-advanced-search')
const isAccordion = computed(() => className.value.includes('jkit-accordion'))
const attributes = computed(() => {
  if (!element.value) return {}
  const safe = { ...element.value.attrs }
  // No XML namespace or inline handlers can enter the Vue render tree.
  delete safe.xmlns
  if (element.value.tag === 'svg' && safe.viewbox) {
    safe.viewBox = safe.viewbox
    delete safe.viewbox
  }
  return safe
})
</script>

<template>
  <template v-if="typeof node === 'string'">{{ node }}</template>
  <ContactForm v-else-if="isForm" />
  <LegacyBmiCalculator v-else-if="isBmi" />
  <div v-else-if="isMap" v-bind="attributes" role="img" aria-label="Ubicación: Lorenzo de Garaycoa 3209 y Argentina, Guayaquil" style="height:405px" />
  <LegacyDoctorSearch v-else-if="isSearch" :doctors="doctors ?? []" />
  <LegacyAccordion v-else-if="isAccordion" :node="element!" />
  <component :is="element!.tag" v-else v-bind="attributes">
    <LegacyNode v-for="(child, index) in element!.children" :key="index" :node="child" :doctors="doctors" />
  </component>
</template>

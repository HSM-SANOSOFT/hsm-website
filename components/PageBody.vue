<script setup lang="ts">
import type { Page } from '../domain/page'
import type { Doctor } from '../domain/doctor'
import ContactForm from './ContactForm.vue'

defineProps<{ page: Page; doctors?: Doctor[] }>()
</script>

<template>
  <div class="page-body" :class="{ 'page-home': page.path === '/', 'page-article': page.kind === 'post' }">
    <div v-if="page.layout?.length && page.layout.every(block => block.children?.every(child => child.type === 'shortcode'))" class="page-content"><h1>{{ page.sections.find(section => section.heading)?.heading }}</h1></div>
    <LegacyNode v-if="page.legacy" :node="page.legacy" :doctors="doctors" />
    <div v-else-if="page.layout?.length" class="source-layout">
      <LayoutBlock v-for="(block, index) in page.layout" :key="index" :block="block" :level="0" />
    </div>
    <div v-else class="page-content">
      <h1>{{ page.title.replace(' - Hospital Santamaria', '') }}</h1>
      <section v-for="(section, index) in page.sections" :key="index" class="content-section">
        <h2 v-if="section.heading">{{ section.heading }}</h2>
        <p v-if="section.text" class="section-copy">{{ section.text }}</p>
      </section>
    </div>
    <div v-if="page.path === '/contactanos/' && !JSON.stringify(page.layout).includes('metform')" class="page-content"><ContactForm /></div>
    <div v-if="page.iframe && !JSON.stringify(page.layout).includes(page.iframe)" class="page-content"><iframe :src="page.iframe" :title="page.title" class="patient-frame" loading="lazy" /></div>
  </div>
</template>

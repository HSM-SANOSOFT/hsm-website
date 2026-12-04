<script setup lang="ts">
import type { Page } from '../domain/page'
import ContactForm from './ContactForm.vue'
defineProps<{ page: Page }>()
const heroAsset = (page: Page) => page.path === '/' ? page.images?.find(image => image.src.includes('20260703_110547'))?.src : page.images?.[0]?.src
</script>

<template>
  <div class="page-body" :class="{ 'page-home': page.path === '/', 'page-article': page.kind === 'post' }">
    <div v-if="heroAsset(page)" class="page-hero" :style="{ backgroundImage: `url('${heroAsset(page)}')` }" />
    <div class="page-content">
      <h1 v-if="page.kind === 'post'">{{ page.title.replace(' - Hospital Santamaria', '') }}</h1>
      <template v-for="(section, index) in page.sections" :key="index">
        <section class="content-section">
          <h1 v-if="index === 0 && page.kind !== 'post' && section.heading">{{ section.heading }}</h1>
          <h2 v-else-if="section.heading">{{ section.heading }}</h2>
          <p v-if="section.text" class="section-copy">{{ section.text }}</p>
        </section>
      </template>
      <iframe v-if="page.iframe" :src="page.iframe" :title="page.title" loading="lazy" class="patient-frame" />
      <ContactForm v-if="page.path === '/contactanos/'" />
      <div v-if="(page.images?.length ?? 0) > 1" class="media-grid">
        <img v-for="image in (page.images ?? []).filter(image => image.src !== heroAsset(page))" :key="image.src" :src="image.src" :alt="image.alt" loading="lazy">
      </div>
      <nav v-if="page.links?.length" class="content-links" aria-label="Enlaces relacionados">
        <NuxtLink v-for="(link, index) in page.links.filter(link => link.href.startsWith('/') && !link.href.includes('/wp-content/')).slice(0, 24)" :key="index" :to="link.href">{{ link.text }}</NuxtLink>
      </nav>
    </div>
  </div>
</template>

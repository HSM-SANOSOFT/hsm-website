<script setup lang="ts">
import type { ContentBlock } from '../domain/page'
import ContactForm from './ContactForm.vue'

const props = defineProps<{ block: ContentBlock; level: number }>()
const isPanel = computed(() => props.block.type === 'row' || props.block.type === 'column')
const lines = computed(() => props.block.text?.split('\n').filter(Boolean) ?? [])
const allowedHeight = computed(() => /^\d+(px|vh|em|rem)$/.test(props.block.minHeight ?? '') ? props.block.minHeight : undefined)
const allowedPadding = (value?: string) => /^\d+(px|em|rem)$/.test(value ?? '') ? value : undefined
const external = (href: string) => /^https:\/\//.test(href)
const safeLink = (href: string) => href.startsWith('/') && !href.includes('/wp-content/') && !href.includes('/website_') || external(href) || /^mailto:|^tel:/.test(href)
const cards = computed(() => props.block.type === 'column' && (props.block.children?.length ?? 0) > 2 && props.block.children?.every(child => ['icon-box', 'jkit_icon_box'].includes(child.type)))
const alphabet = computed(() => props.block.type === 'row' && (props.block.children?.length ?? 0) > 10 && props.block.children?.every(child => child.type === 'column'))
const postTitle = (index: number) => props.block.text?.split('\n').filter(line => line && line !== 'Leer más')[index * 2] ?? ''
const postHref = (index: number) => props.block.links?.find(link => link.text.trim().split('\n')[0] === postTitle(index))?.href ?? '#'
</script>

<template>
  <div v-if="isPanel" class="layout-panel" :class="[`layout-${block.type}`, { 'layout-top': level === 0, 'layout-cards': cards, 'layout-alphabet': alphabet }]" :style="{ backgroundImage: block.background ? `url('${block.background}')` : undefined, minHeight: allowedHeight, paddingTop: allowedPadding(block.paddingTop), paddingBottom: allowedPadding(block.paddingBottom) }">
    <LayoutBlock v-for="(child, index) in block.children" :key="index" :block="child" :level="level + 1" />
  </div>
  <div v-else-if="['heading', 'elementskit-heading', 'jkit_heading', 'jkit_post_title'].includes(block.type)" class="widget-heading">
    <h2 v-if="lines[0]">{{ block.type === 'heading' ? lines.join(' ') : lines[0] }}</h2>
    <p v-for="(line, index) in block.type === 'heading' ? [] : lines.slice(1)" :key="index" class="widget-subtitle">{{ line }}</p>
  </div>
  <div v-else-if="['button', 'jkit_button'].includes(block.type)" class="widget-action">
    <NuxtLink v-for="(link, index) in block.links?.filter(link => safeLink(link.href))" :key="index" :to="link.href" class="action-link">{{ link.text.trim() || lines[0] }}</NuxtLink>
    <span v-if="!block.links?.some(link => safeLink(link.href)) && lines[0]">{{ lines[0] }}</span>
  </div>
  <div v-else-if="['image', 'jkit_post_featured_image'].includes(block.type)" class="widget-image">
    <img v-for="image in block.images" :key="image.src" :src="image.src" :alt="image.alt" loading="lazy">
  </div>
  <div v-else-if="block.type === 'bdt-iframe' && block.iframe" class="widget-iframe"><iframe :src="block.iframe" :title="lines[0] || 'Aplicación de pacientes'" class="patient-frame" loading="lazy" /></div>
  <ContactForm v-else-if="block.type === 'metform'" />
  <div v-else-if="block.type === 'jkit_post_block'" class="widget-post-grid">
    <NuxtLink v-for="(image, index) in block.images" :key="image.src + index" :to="postHref(index)" class="widget-post-card">
      <img :src="image.src" :alt="image.alt" loading="lazy">
      <h3>{{ postTitle(index) || image.alt }}</h3>
    </NuxtLink>
  </div>
  <div v-else-if="block.type === 'shortcode'" class="widget-post-grid">
    <NuxtLink v-for="(image, index) in block.images" :key="image.src" :to="block.links?.[index]?.href ?? '#'" class="widget-post-card" :aria-label="block.links?.[index]?.text.trim() || image.alt"><img :src="image.src" :alt="image.alt" loading="lazy"><h3>{{ block.links?.[index]?.text.trim() }}</h3></NuxtLink>
  </div>
  <div v-else-if="block.type === 'bdt-image-accordion'" class="widget-promotion-grid">
    <article v-for="(promotion, index) in block.promotions" :key="promotion.image.src"><img :src="promotion.image.src" :alt="promotion.image.alt" loading="lazy"><h2>{{ promotion.image.alt }}</h2><p>{{ promotion.text }}</p><NuxtLink v-if="block.links?.[index * 2 + 1]?.href" :to="block.links[index * 2 + 1].href">Agenda tu cita</NuxtLink></article>
  </div>
  <div v-else-if="block.type === 'jkit_product_carousel'" class="widget-doctor-carousel">
    <NuxtLink v-for="(image, index) in block.images" :key="image.src" :to="block.links?.[index * 2]?.href ?? '/encuentra-a-un-medico/'"><img :src="image.src" :alt="image.alt" loading="lazy"><strong>{{ image.alt }}</strong></NuxtLink>
  </div>
  <div v-else-if="block.type === 'jkit_client_logo'" class="widget-gallery">
    <NuxtLink v-for="(image, index) in block.images" :key="image.src + index" :to="block.links?.[index]?.href && safeLink(block.links[index].href) ? block.links[index].href : '#'" :aria-label="block.links?.[index]?.text || image.alt || 'Ver imagen'"><img :src="image.src" :alt="image.alt" loading="lazy"></NuxtLink>
  </div>
  <div v-else-if="['icon-box', 'jkit_icon_box', 'elementskit-icon-box'].includes(block.type)" class="widget-icon-box">
    <h3 v-if="lines[0]">{{ lines[0] }}</h3>
    <p v-for="(line, index) in lines.slice(1).filter((line: string) => !block.links?.some(link => link.text.trim() === line.trim()))" :key="index">{{ line }}</p>
    <NuxtLink v-for="(link, index) in block.links?.filter(link => safeLink(link.href))" :key="index" :to="link.href">{{ link.text.trim() || 'Más información' }}</NuxtLink>
  </div>
  <div v-else-if="block.type === 'jkit_accordion'" class="widget-accordion">
    <details v-for="(item, index) in block.items" :key="index"><summary>{{ item.question }}</summary><p>{{ item.answer }}</p></details>
  </div>
  <article v-else-if="block.type === 'theme-post-content'" class="widget-article">
    <p v-for="(line, index) in lines" :key="index">{{ line }}</p>
    <img v-for="image in block.images" :key="image.src" :src="image.src" :alt="image.alt" loading="lazy">
  </article>
  <div v-else-if="block.type === 'text-editor' || block.type === 'icon-list'" class="widget-copy">
    <p v-for="(line, index) in lines" :key="index">{{ line }}</p>
    <NuxtLink v-for="(link, index) in block.links?.filter(link => safeLink(link.href))" :key="index" :to="link.href">{{ link.text }}</NuxtLink>
  </div>
  <div v-else-if="block.type === 'video' && block.images?.length" class="widget-image"><img v-for="image in block.images" :key="image.src" :src="image.src" :alt="image.alt" loading="lazy"></div>
  <div v-else-if="lines.length && !['menu-anchor', 'divider', 'metform', 'google_maps', 'shortcode'].includes(block.type)" class="widget-copy"><p v-for="(line, index) in lines" :key="index">{{ line }}</p></div>
</template>

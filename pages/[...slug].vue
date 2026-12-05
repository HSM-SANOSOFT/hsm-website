<script setup lang="ts">
import type { Page } from '../domain/page'
import type { Doctor, Specialty } from '../domain/doctor'

const route = useRoute()
const { data } = await useFetch<{ page: Page | null; doctor: Doctor | null; doctors: Doctor[]; specialties: Specialty[] }>('/api/content', { query: { path: route.path } })
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada' })
const record = data.value
const title = record.page?.title ?? `${record.doctor?.name} - Hospital Santamaria`
useSeoMeta({ title, description: record.page?.description || `Hospital Santamaria · ${title}` })
const legacyBody = computed(() => {
  const id = record.page?.legacy?.attrs['data-elementor-id'] ?? record.doctor?.legacy?.attrs['data-elementor-id']
  return id ? `elementor-kit-20 elementor-page elementor-page-${id} woocommerce` : 'elementor-kit-20'
})
const sources = record.page?.styles ?? record.doctor?.styles ?? []
useHead({ bodyAttrs: { class: legacyBody, 'data-legacy-path': route.path }, link: [
  { rel: 'canonical', href: `https://hospitalsantamaria.com.ec${route.path.endsWith('/') ? route.path : `${route.path}/`}` },
  ...sources.map(href => ({ rel: 'stylesheet', href }))
] })
</script>

<template>
  <div>
    <SiteHeader />
    <main>
    <PageBody v-if="record.page?.path === '/encuentra-a-un-medico/' && record.page.legacy" :page="record.page" :doctors="record.doctors" />
    <DoctorDirectory v-else-if="record.page?.path === '/encuentra-a-un-medico/'" :doctors="record.doctors" :specialties="record.specialties" />
    <LegacyNode v-else-if="record.doctor?.legacy" :node="record.doctor.legacy" />
    <DoctorProfile v-else-if="record.doctor" :doctor="record.doctor" />
      <PageBody v-else-if="record.page" :page="record.page" />
    </main>
    <SiteFooter />
  </div>
</template>

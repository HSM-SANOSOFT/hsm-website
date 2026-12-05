<script setup lang="ts">
import type { Doctor, Specialty } from '../domain/doctor'
const props = defineProps<{ doctors: Doctor[]; specialties: Specialty[] }>()
const selected = ref('')
const visible = computed(() => props.doctors.filter(doctor => !selected.value || doctor.path.includes(`/${selected.value.replaceAll('-', '_')}/`) || doctor.specialties.some(specialty => specialty.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(' ', '-').includes(selected.value))))
const search = ref('')
const pageNumber = ref(1)
const results = computed(() => visible.value.filter((doctor: Doctor) => doctor.name.toLowerCase().includes(search.value.toLowerCase())))
const paged = computed(() => results.value.slice((pageNumber.value - 1) * 12, pageNumber.value * 12))
watch([selected, search], () => { pageNumber.value = 1 })
</script>

<template>
  <div class="page-content directory">
    <div class="directory-intro"><div><p>Encuentra a un Doctor</p><h1>Encuentra un Especialista</h1></div><label>Buscar médicos <input v-model="search" type="search" placeholder="Buscar médicos"></label></div>
    <div class="directory-columns">
      <aside><h2>Especialidades</h2><div class="specialty-filters"><button type="button" :aria-pressed="!selected" @click="selected = ''">Todas</button><button v-for="item in specialties" :key="item.slug" type="button" :aria-pressed="selected === item.slug" @click="selected = item.slug">{{ item.name }}</button></div></aside>
      <div class="directory-results">
        <p class="result-count">Showing {{ results.length ? (pageNumber - 1) * 12 + 1 : 0 }}–{{ Math.min(pageNumber * 12, results.length) }} of {{ results.length }} results</p>
        <div class="doctor-grid">
          <NuxtLink v-for="doctor in paged" :key="doctor.path" :to="doctor.path" class="doctor-card">
            <img v-if="doctor.portrait" :src="doctor.portrait" :alt="doctor.name" loading="lazy">
            <p>{{ doctor.specialties.join(' · ') }}</p><h3>{{ doctor.name }}</h3>
          </NuxtLink>
        </div>
        <nav v-if="results.length > 12" aria-label="Páginas de médicos" class="directory-pages"><button v-for="number in Math.ceil(results.length / 12)" :key="number" :aria-current="number === pageNumber ? 'page' : undefined" type="button" @click="pageNumber = number">{{ number }}</button></nav>
      </div>
    </div>
  </div>
</template>

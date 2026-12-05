<script setup lang="ts">
import type { Doctor } from '../domain/doctor'

const props = defineProps<{ doctors: Doctor[] }>()
const search = ref('')
const specialty = ref('')
const slug = (value: string) => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const matches = computed(() => props.doctors.filter(doctor => doctor.name.toLocaleLowerCase('es').includes(search.value.toLocaleLowerCase('es')) && (!specialty.value || doctor.specialties.some(name => slug(name) === specialty.value))))
const options = computed(() => [...new Set(props.doctors.flatMap(doctor => doctor.specialties.map(slug)))].sort())
</script>

<template>
  <div class="shopengine-advanced-search legacy-doctor-search">
    <div class="search-input-group">
      <label for="legacy-doctor-query" class="screen-reader-text">Buscar médicos</label>
      <span class="search-btn" aria-hidden="true">⌕</span>
      <input id="legacy-doctor-query" v-model="search" type="search" class="shopengine-advanced-search-input" placeholder="Search For Products...">
      <select v-model="specialty" class="shopengine-ele-nav-search-select" aria-label="Especialidad médica"><option value="">Todas las Especialidaded</option><option v-for="option in options" :key="option" :value="option">{{ option.replaceAll('-', ' ') }}</option></select>
    </div>
    <ul v-if="search || specialty" class="products columns-4 search-results"><li v-for="doctor in matches" :key="doctor.path" class="archive-product-container"><NuxtLink :to="doctor.path"><img :src="doctor.portrait" :alt="doctor.name"><h3>{{ doctor.name }}</h3></NuxtLink></li></ul>
  </div>
</template>

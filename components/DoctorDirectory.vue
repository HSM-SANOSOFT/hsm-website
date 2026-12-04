<script setup lang="ts">
import type { Doctor, Specialty } from '../domain/doctor'
const props = defineProps<{ doctors: Doctor[]; specialties: Specialty[] }>()
const selected = ref('')
const visible = computed(() => props.doctors.filter(doctor => !selected.value || doctor.path.includes(`/${selected.value.replaceAll('-', '_')}/`) || doctor.specialties.some(specialty => specialty.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(' ', '-').includes(selected.value))))
</script>

<template>
  <div class="page-content directory">
    <h1>Encuentra un Especialista</h1>
    <h2>Especialidades</h2>
    <div class="specialty-filters"><button type="button" :aria-pressed="!selected" @click="selected = ''">Todas</button><button v-for="item in specialties" :key="item.slug" type="button" :aria-pressed="selected === item.slug" @click="selected = item.slug">{{ item.name }}</button></div>
    <div class="doctor-grid">
      <NuxtLink v-for="doctor in visible" :key="doctor.path" :to="doctor.path" class="doctor-card">
        <img v-if="doctor.portrait" :src="doctor.portrait" :alt="doctor.name" loading="lazy">
        <h3>{{ doctor.name }}</h3><p>{{ doctor.specialties.join(' · ') }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

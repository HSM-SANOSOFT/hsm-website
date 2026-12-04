<script setup lang="ts">
import type { Doctor } from '../domain/doctor'
defineProps<{ doctor: Doctor }>()
</script>

<template>
  <div class="profile page-content">
    <div class="profile-intro">
      <img v-if="doctor.portrait" :src="doctor.portrait" :alt="doctor.name" class="portrait">
      <div><h1>{{ doctor.name }}</h1><p>{{ doctor.specialties.join(' · ') }}</p><NuxtLink to="/contactanos/" class="action-link">Solicite una cita</NuxtLink></div>
    </div>
    <section v-for="(section, index) in doctor.sections" :key="index" class="content-section">
      <h2 v-if="section.heading && section.heading !== doctor.name">{{ section.heading }}</h2>
      <p v-if="section.text" class="section-copy">{{ section.text }}</p>
    </section>
  </div>
</template>

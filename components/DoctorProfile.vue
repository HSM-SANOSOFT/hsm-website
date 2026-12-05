<script setup lang="ts">
import type { Doctor } from '../domain/doctor'
defineProps<{ doctor: Doctor }>()
</script>

<template>
  <div class="profile page-content">
    <div class="profile-intro">
      <img v-if="doctor.portrait" :src="doctor.portrait" :alt="doctor.name" class="portrait">
      <div><h1>{{ doctor.name }}</h1><p>Category: <strong>{{ doctor.specialties.join(' · ') }}</strong></p><NuxtLink to="/contactanos/" class="action-link">Solicite una cita</NuxtLink></div>
    </div>
    <div class="profile-columns">
      <div class="profile-details">
        <section v-if="doctor.sections[0]" class="content-section">
          <p v-for="(line, index) in doctor.sections[0].text?.split('\n').filter(Boolean)" :key="index" class="profile-field">{{ line }}</p>
        </section>
        <section v-for="(section, index) in doctor.sections.slice(2).filter(section => section.heading && section.heading !== 'Related products' && section.heading !== 'Especialistas Similares:' && !doctor.links.some(link => link.text === section.heading && link.href.includes('/medicos/')))" :key="index" class="content-section">
          <h2 v-if="section.heading">{{ section.heading }}</h2>
          <p v-if="section.text" class="section-copy">{{ section.text }}</p>
        </section>
        <section class="content-section related-doctors">
          <h2>Especialistas Similares:</h2>
          <div class="related-grid"><NuxtLink v-for="link in doctor.links.filter(link => link.href.startsWith('/encuentra-a-un-medico/medicos/') && link.text !== 'Read more').slice(0, 4)" :key="link.href" :to="link.href"><img :src="doctor.images?.find(image => image.alt === link.text)?.src" :alt="link.text" loading="lazy"><strong>{{ link.text }}</strong></NuxtLink></div>
        </section>
      </div>
      <aside v-if="doctor.sections[1]" class="practice-card">
        <h2>{{ doctor.sections[1].heading }}</h2>
        <p v-for="(line, index) in doctor.sections[1].text?.split('\n').filter(Boolean)" :key="index">{{ line }}</p>
      </aside>
    </div>
  </div>
</template>

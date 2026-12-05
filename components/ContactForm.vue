<script setup lang="ts">
import { validateContactRequest } from '../domain/contact-request'

const form = reactive({ identityDocument: '', firstName: '', lastName: '', phone: '', city: '', email: '', address: '', services: [] as string[], comment: '', consent: false })
const message = ref('')
const sending = ref(false)

async function submit() {
  const validation = validateContactRequest(form)
  if (!validation.ok) {
    message.value = 'Completa los campos obligatorios'
    return
  }
  sending.value = true
  try {
    await $fetch('/api/contact', { method: 'POST', body: validation.value })
  } catch {
    // The submission adapter intentionally declines all requests.
  } finally {
    message.value = 'El formulario no está disponible todavía. Por favor, comunícate por teléfono.'
    sending.value = false
  }
}
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="submit">
    <h2>Contáctenos</h2>
    <p v-if="message" role="alert">{{ message }}</p>
    <div class="form-fields">
      <label>Documento de Identidad <input v-model="form.identityDocument" name="identityDocument" autocomplete="off" required></label>
      <label>Nombre <input v-model="form.firstName" name="firstName" autocomplete="given-name" required></label>
      <label>Apellido <input v-model="form.lastName" name="lastName" autocomplete="family-name" required></label>
      <label>Teléfono <input v-model="form.phone" name="phone" type="tel" autocomplete="tel" required></label>
      <label>Ciudad <input v-model="form.city" name="city" autocomplete="address-level2" required></label>
      <label>Email <input v-model="form.email" name="email" type="email" autocomplete="email" required></label>
      <label>Dirección <input v-model="form.address" name="address" autocomplete="street-address" required></label>
      <label>Servicios <select v-model="form.services" name="services" multiple><option>Consulta</option><option>Emergencia</option><option>Hospitalización</option><option>Otros servicios</option></select></label>
      <label class="wide-field">Pregunta o comentario <textarea v-model="form.comment" name="comment" rows="5" required /></label>
    </div>
    <label class="consent-field"><input v-model="form.consent" type="checkbox" name="consent" required> Acepto la política de tratamiento de datos personales</label>
    <button type="submit" :disabled="sending">Enviar</button>
  </form>
</template>

<style scoped>
.contact-form { max-width: 890px; margin: 40px 0; padding: 35px; background: #f8f9f8; }
.form-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
label { display: block; font-weight: 500; }
input:not([type='checkbox']), textarea, select { display: block; margin-top: 6px; width: 100%; min-width: 0; padding: 12px; border: 1px solid #bcc8d7; border-radius: 3px; font: inherit; background: #fff; }
select { min-height: 110px; }
.wide-field { grid-column: 1 / -1; }
.consent-field { display: flex; gap: 8px; align-items: flex-start; margin: 24px 0; }
button { background: #13448c; color: #fff; padding: 12px 28px; border: 0; border-radius: 3px; font: inherit; cursor: pointer; }
button:disabled { opacity: .65; cursor: wait; }
[role='alert'] { color: #a62020; font-weight: 600; }
@media (max-width: 600px) { .contact-form { padding: 18px; } .form-fields { grid-template-columns: 1fr; } }
</style>

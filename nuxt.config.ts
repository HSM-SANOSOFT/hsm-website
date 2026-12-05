export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint'],
  css: ['~/assets/legacy-css/overrides.css'],
  app: { head: { htmlAttrs: { lang: 'es' } } },
  typescript: { strict: true }
})

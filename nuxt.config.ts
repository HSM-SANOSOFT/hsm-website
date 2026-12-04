export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint'],
  css: ['~/assets/css/site.css'],
  app: { head: { htmlAttrs: { lang: 'es' } } },
  typescript: { strict: true }
})

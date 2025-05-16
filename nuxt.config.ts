// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: "2024-08-19",
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],
  css: [
    '@/assets/css/main.css'
  ],
  tailwindcss: {
    config: {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Funnel Display"', 'sans-serif'], 
          },
        },
      },
    },
  },
});

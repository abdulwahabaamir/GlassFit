// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: "2024-08-19",
  devtools: { enabled: true },
  ssr: false,
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    "pinia-plugin-persistedstate/nuxt",
  ],
  components: [
    {
      path: "~/components/global/",
      pathPrefix: false,
    },
    {
      path: '~/components/icons/',
      pathPrefix: false, 
    },
    {
      path: '~/components/images/',
      pathPrefix: false, 
    },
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
  runtimeConfig: {
    public: {
      baseURL: process.env.BASE_URL || "https://glass-backend-phr1.onrender.com/api/v1",
    },
  },
});

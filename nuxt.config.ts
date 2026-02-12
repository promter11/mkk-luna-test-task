// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.scss"],
  devtools: {
    enabled: true,
  },
  modules: ["@pinia/nuxt"],
});

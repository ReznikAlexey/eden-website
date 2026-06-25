export default defineNuxtConfig({
  future: {
    compatibilityVersion: 3,
  },
  compatibilityDate: '2024-11-01',
  build: {
    transpile: ["vueuc"],
  },
  app: {
    head: {
      title: "Eden",
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=block",
        },
          {
            rel: "icon",
            type: "image/x-icon",
            href: "favicon.ico",
          },
          {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: "apple-touch-icon.png",
          },
          {
            rel: "icon",
            type: "image/png",
            sizes: "32x32",
            href: "/favicon-32x32.png",
          },
          {
            rel: "icon",
            type: "image/png",
            sizes: "16x16",
            href: "/favicon-16x16.png",
          },
      ],
      // link: [
      //   {
      //     rel: "icon",
      //     type: "image/x-icon",
      //     href: "favicon.ico",
      //   },
      //   {
      //     rel: "apple-touch-icon",
      //     sizes: "180x180",
      //     href: "apple-touch-icon.png",
      //   },
      //   {
      //     rel: "icon",
      //     type: "image/png",
      //     sizes: "32x32",
      //     href: "/favicon-32x32.png",
      //   },
      //   {
      //     rel: "icon",
      //     type: "image/png",
      //     sizes: "16x16",
      //     href: "/favicon-16x16.png",
      //   },
      //   {
      //     rel: "preconnect",
      //     href: "https://fonts.googleapis.com",
      //   },
      //   {
      //     rel: "preconnect",
      //     href: "https://fonts.gstatic.com",
      //     crossorigin: true,
      //   },
      //   {
      //     rel: "stylesheet",
      //     href: "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
      //   },
      // ],
    },
  },
  devtools: { enabled: false },
  modules: [
    // "@nuxt/eslint",
    // "@pinia/nuxt",
    // "pinia-plugin-persistedstate/nuxt",
    "@nuxt/image",
    // "@nuxt/fonts",
    // "nuxtjs-naive-ui",
    // "nuxt-swiper",
    // "@vueuse/nuxt",
    "@nuxtjs/i18n",
  ],
  image: {
    format: ["webp"],
    quality: 80,
    providers: {
      none: { provider: "none" },
    },
  },
  i18n: {
    strategy: "no_prefix",
    defaultLocale: "ru",
    langDir: "locales",
    locales: [
      { code: "ru", name: "Ru", file: "ru.json" },
      { code: "kz", name: "Kz", file: "kz.json" },
      { code: "en", name: "En", file: "en.json" },
    ],
  },
  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
  css: [
    "~/assets/styles/_reset.scss",
    "~/assets/styles/main.scss",
    "~/assets/styles/mobile.scss",
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
          @use "~/assets/styles/_functions.scss" as *;
          @use "~/assets/styles/_variables.scss" as *;
        `,
        },
      },
    },
  },
  // fonts: {
  //   defaults: {
  //     weights: [400],
  //     styles: ["normal", "italic"],
  //     subsets: [
  //       "cyrillic-ext",
  //       "cyrillic",
  //       "greek-ext",
  //       "greek",
  //       "vietnamese",
  //       "latin-ext",
  //       "latin",
  //     ],
  //   },
  // },
  components: [
    { path: "~/components/common", pathPrefix: false },
    { path: "~/components/modules", pathPrefix: false },
    "~/components",
  ],
  ssr: true,
});

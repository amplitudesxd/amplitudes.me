import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-12-28',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      charset: 'UTF-8',
      viewport: 'width=device-width, initial-scale=1.0',
      title: 'amplitudes',
      meta: [{ name: 'theme-color', content: '#c27aff' }],
      link: [
        {
          rel: 'preload',
          href: '/fonts/InterVariable.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    preset: 'cloudflare-pages',
    prerender: {
      autoSubfolderIndex: false,
    },
  },
  modules: [
    '@nuxtjs/sitemap',
    '@nuxt/content',
    '@nuxt/icon',
  ],
  icon: {
    customCollections: [{ prefix: 'logo', dir: './app/assets/icons' }],
    clientBundle: {
      scan: true,
    },
  },
  site: {
    url: 'https://amplitudes.me',
  },
  sitemap: {
    zeroRuntime: true,
  },
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
        },
      },
    },
  },
});

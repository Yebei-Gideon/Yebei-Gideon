import { env } from './server/utils/env';

/** https://nuxt.com/docs/api/configuration/nuxt-config */
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@vueuse/nuxt',
    '@vueuse/motion/nuxt',
    '@nuxtjs/seo',
    '@nuxt/image',
    '@nuxtjs/turnstile',
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
    },
  },

  site: {
    url: env.siteUrl,
    name: 'Yebei-Gideon - Software Engineer',
    description: 'Full-stack engineer building scalable, accessible web applications.',
    defaultLocale: 'en',
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },

  runtimeConfig: {
    turnstile: {
      secretKey: env.turnstileSecretKey,
    },
    public: {
      turnstile: {
        siteKey: env.turnstileSiteKey,
      },
      siteUrl: env.siteUrl,
    },
  },

  turnstile: {
    secretKey: env.turnstileSecretKey,
    siteKey: env.turnstileSiteKey,
  },

  experimental: {},
  $production: {},
  $development: {
    devtools: {
      enabled: true,
      timeline: {
        enabled: true,
      },
    },

    debug: {
      templates: true,
      hydration: true,
      perf: true,
      modules: true,
    },

    modules: [
      '@nuxt/devtools',
      '@nuxt/a11y',
      '@nuxt/hints',
    ],
  },

  css: ['~/assets/css/main.css'],

  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
    families: [
      {
        name: 'Space Grotesk',
        provider: 'google',
        weights: [500, 600, 700],
      },
      {
        name: 'Plus Jakarta Sans',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
      {
        name: 'JetBrains Mono',
        provider: 'google',
        weights: [400, 500, 600],
      },
    ],
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'dark',
  },

  icon: {
    class: 'nuxt-icon',
    mode: 'css',
    cssLayer: 'base',
  },

  image: {},

  ui: {
    experimental: {
      componentDetection: true,
    },
    theme: {
      colors: [
        'primary',
        'secondary',
        'accent',
        'info',
        'success',
        'warning',
        'error',
      ],
    },
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error',
      },
    },
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      standalone: false,
    },
  },
});

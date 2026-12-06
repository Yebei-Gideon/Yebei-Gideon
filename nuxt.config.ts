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
    '@nuxt/content',
    'nuxt-studio',
  ],

  imports: {
    dirs: [
      'composables',
      'composables/**',
      'components',
      'components/**',
      'utils',
      'utils/**',
    ],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Yebei-Gideon - Software Engineer',
      titleTemplate: '%s | Yebei-Gideon - Software Engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#21262c' },
        { name: 'apple-mobile-web-app-title', content: 'YG' },
        { name: 'msapplication-TileColor', content: '#21262c' },
        { name: 'msapplication-TileImage', content: '/icons/favicon-144x144.png' },
        { name: 'msapplication-config', content: '/browserconfig.xml' },
      ],
      link: [
        { rel: 'apple-touch-icon', sizes: '57x57', href: '/icons/favicon-57x57.png' },
        { rel: 'apple-touch-icon', sizes: '60x60', href: '/icons/favicon-60x60.png' },
        { rel: 'apple-touch-icon', sizes: '72x72', href: '/icons/favicon-72x72.png' },
        { rel: 'apple-touch-icon', sizes: '76x76', href: '/icons/favicon-76x76.png' },
        { rel: 'apple-touch-icon', sizes: '114x114', href: '/icons/favicon-114x114.png' },
        { rel: 'apple-touch-icon', sizes: '120x120', href: '/icons/favicon-120x120.png' },
        { rel: 'apple-touch-icon', sizes: '144x144', href: '/icons/favicon-144x144.png' },
        { rel: 'apple-touch-icon', sizes: '152x152', href: '/icons/favicon-152x152.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/favicon-180x180.png' },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/icons/favicon-16x16.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/icons/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '96x96',
          href: '/icons/favicon-96x96.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '192x192',
          href: '/icons/favicon-192x192.png',
        },
        { rel: 'shortcut icon', type: 'image/x-icon', href: '/icons/favicon.ico' },
        { rel: 'icon', type: 'image/x-icon', href: '/icons/favicon.ico' },

        { rel: 'manifest', href: '/manifest.json' },

        {
          rel: 'icon',
          type: 'image/png',
          href: '/icons/favicon-96x96.png',
          sizes: '96x96',
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/icons/favicon.svg' },
        { rel: 'shortcut icon', href: '/icons/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },

        { rel: 'icon', type: 'image/svg+xml', href: '/icons/favicon.svg' },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/icons/favicon-96x96.png',
          sizes: '96x96',
        },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.json' },
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
    layoutTransition: {
      name: 'layout',
      mode: 'out-in',
    },
  },

  studio: {
    dev: false,
    route: '/editor',
    git: {
      commit: {
        messagePrefix: '[Studio] Update content:',
      },
    },
    repository: {
      provider: 'github',
      branch: 'main',
      owner: 'Yebei-Gideon',
      repo: 'portfolio',
    },
  },

  vite: {
    resolve: {
      tsconfigPaths: true,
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
    smtp: {
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      user: env.smtpUser,
      pass: env.smtpPass,
      contactFromName: env.contactFromName,
      contactFromEmail: env.contactFromEmail,
      contactToEmail: env.contactToEmail,
    },
    turnstile: {
      secretKey: env.turnstileSecretKey,
    },
    public: {
      turnstile: {
        siteKey: env.turnstileSiteKey,
      },
      siteUrl: env.siteUrl,
      blogUrl: env.blogUrl,
    },
    logLevel: env.logLevel,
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

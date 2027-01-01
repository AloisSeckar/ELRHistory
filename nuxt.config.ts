export default defineNuxtConfig({

  extends: [
    'nuxt-ignis',
  ],

  modules: [
    '@nuxtjs/cloudinary',
  ],

  runtimeConfig: {
    public: {
      // default language
      lang: 'en',
      // excessive logging
      debug: false,
      // config for image provider
      cloudinary: {
        baseURL: `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`,
        preset: 'elrhistory',
        folder: 'elrhistory',
      },
      // fallback config for site description
      webTitle: 'ELRHistory',
      webAbout: 'This is a welcome text displayed on the index page.<br /><br />It can be <strong>HTML <span style="color: red">formatted</span></strong>.',
      webAuthor: 'Alois Sečkár',
      webLink: 'https://alois-seckar.cz/',
      // social media image
      ogImage: '/og.jpg',
      // map page background image (TODO move to database?)
      mapImage: '/map.jpg',
      mapImageWidth: 1000,
      mapImageHeight: 600,
    },
  },

  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('pinia') || id.includes('Pinia')) {
              return 'pinia'
            }
          },
        },
      },
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  ignis: {
    preset: {
      ui: 'tailwind',
      db: 'supabase',
      forms: 'formkit',
    },
    config: {
      nuxt: {
        ssr: false,
      },
    },
    default: {
      css: false,
    },
    content: {
      i18n: {
        enabled: true,
        strategy: 'no_prefix',
        default: process.env.NUXT_PUBLIC_LANG || 'en',
      },
      social: {
        enabled: true,
        url: 'https://krc-historie.cz/',
      },
    },
  },

  image: {
    cloudinary: {
      baseURL: `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`,
    },
    presets: {
      thumb: {
        modifiers: {
          fit: 'cover',
          format: 'jpg',
          width: 120,
          height: 80,
        },
      },
    },
  },

  // required to allow images and upload widget from Cloudinary
  security: {
    headers: {
      // production default 'credentialless' blocks the iframe the widget opens
      crossOriginEmbedderPolicy: 'unsafe-none',
      contentSecurityPolicy: {
        'img-src': ['\'self\'', 'https://res.cloudinary.com/'],
      },
    },
  },

})

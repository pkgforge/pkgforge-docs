import type { LanguageRegistration } from 'shiki'
import { defineConfig } from 'vitepress'

// A copy of the grammar in the soar docs. Copy it again when stav changes
// its syntax.
import stavGrammar from './stav.tmLanguage.json'

export default defineConfig({
  title: 'PkgForge',
  description: 'A package manager, a package repository, and the tools for making portable Linux software',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/logo-128.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo-128.png' }],
    ['meta', { name: 'theme-color', content: '#242A33' }],
    ['meta', { property: 'og:image', content: 'https://pkgforge.qaidvoid.dev/banner.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  cleanUrls: true,
  appearance: 'dark',
  lastUpdated: true,
  sitemap: { hostname: 'https://pkgforge.qaidvoid.dev' },

  markdown: {
    languages: [{ ...stavGrammar, name: 'stav' } as unknown as LanguageRegistration],
  },

  themeConfig: {
    logo: { light: '/lockup-light.svg', dark: '/lockup-dark.svg', alt: 'pkgforge' },
    siteTitle: false,

    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Guide',
        items: [
          { text: 'Packaging', link: '/packaging/' },
          { text: 'Creating Packages', link: '/contributing/creating-packages' },
          { text: 'Package Formats', link: '/formats/' },
          { text: 'Troubleshooting', link: '/troubleshooting/' },
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'Recipe', link: '/packaging/recipe' },
          { text: 'Pin', link: '/packaging/pin' },
          { text: 'Tooling', link: '/packaging/tooling' },
          { text: 'Metadata', link: '/repositories/metadata' },
        ]
      },
      { text: 'Repositories', link: '/repositories/' },
      {
        text: 'About',
        items: [
          { text: 'About', link: '/about' },
          { text: 'History & Lore', link: '/lore' },
        ]
      },
      { text: 'Packages', link: 'https://soarpkgs.qaidvoid.dev' },
      { text: 'Soar', link: 'https://soar.qaidvoid.dev' },
    ],

    sidebar: {
      '/packaging/': [
        {
          text: 'Packaging',
          items: [
            { text: 'Overview', link: '/packaging/' },
            { text: 'Recipe', link: '/packaging/recipe' },
            { text: 'Pin', link: '/packaging/pin' },
            { text: 'Tooling', link: '/packaging/tooling' },
            { text: 'Examples', link: '/packaging/examples' },
            { text: 'Builds', link: '/packaging/builds' },
          ]
        }
      ],
      '/formats/': [
        {
          text: 'Package Formats',
          items: [
            { text: 'Overview', link: '/formats/' },
            { text: 'Static', link: '/formats/static' },
            { text: 'onelf', link: '/formats/onelf' },
            { text: 'AppImage', link: '/formats/appimage' },
            { text: 'FlatImage', link: '/formats/flatimage' },
            { text: 'RunImage', link: '/formats/runimage' },
            { text: 'NixAppImage', link: '/formats/nixappimage' },
            { text: 'Archive', link: '/formats/archive' },
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: 'Troubleshooting',
          items: [
            { text: 'Overview', link: '/troubleshooting/' },
            { text: 'FUSE', link: '/troubleshooting/fuse' },
            { text: 'Fonts', link: '/troubleshooting/fonts' },
            { text: 'Namespaces', link: '/troubleshooting/namespaces' },
          ]
        }
      ],
      '/repositories/': [
        {
          text: 'Repositories',
          items: [
            { text: 'Overview', link: '/repositories/' },
            { text: 'soarpkgs', link: '/repositories/soarpkgs' },
            { text: 'Metadata', link: '/repositories/metadata' },
            { text: 'Security', link: '/repositories/security' },
            { text: 'Custom Repositories', link: '/repositories/custom-repos' },
          ]
        }
      ],
      '/contributing/': [
        {
          text: 'Contributing',
          items: [
            { text: 'Overview', link: '/contributing/' },
            { text: 'Creating Packages', link: '/contributing/creating-packages' },
            { text: 'Package Request', link: '/contributing/package-request' },
          ]
        }
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/pkgforge' },
      { icon: 'discord', link: 'https://discord.gg/djJUs48Zbu' },
    ],

    editLink: {
      pattern: 'https://github.com/pkgforge/pkgforge-docs/edit/main/:path',
      text: 'Edit this page on GitHub'
    },

    search: {
      provider: 'local'
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright &copy; PkgForge'
    }
  }
})

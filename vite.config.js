import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteConfig } from './src/config.js'

const personSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prince Peñaflor',
  jobTitle: 'Front-End Web Developer',
  description: siteConfig.siteDescription,
  url: siteConfig.siteUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Antipolo City',
    addressCountry: 'PH',
  },
  sameAs: [
    `https://github.com/${siteConfig.githubUsername}`,
    'https://www.linkedin.com/in/prynz-peñaflor',
  ],
  knowsAbout: [
    'Front-End Web Development',
    'React',
    'JavaScript',
    'Tailwind CSS',
    'HTML5',
    'CSS3',
    'Responsive Web Design',
    'Web Accessibility',
    'Back-End Development',
    'Google Play Store Deployment',
    'Apple App Store Deployment',
    'AI-Assisted Software Engineering',
  ],
})

const htmlMetadataPlugin = () => ({
  name: 'html-metadata',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      return html
        .replaceAll('%SITE_TITLE%', siteConfig.siteTitle)
        .replaceAll('%SITE_DESCRIPTION%', siteConfig.siteDescription)
        .replaceAll('%SITE_KEYWORDS%', siteConfig.siteKeywords)
        .replaceAll('%SITE_URL%', siteConfig.siteUrl)
        .replaceAll('%SITE_FAVICON%', siteConfig.favicon)
        .replaceAll('%SITE_OG_IMAGE%', siteConfig.ogImage)
        .replaceAll('%SITE_PERSON_SCHEMA%', personSchema)
    },
  },
})

export default defineConfig({
  plugins: [react(), htmlMetadataPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
})

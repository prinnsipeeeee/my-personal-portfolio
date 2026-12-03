/**
 * GitHub Activity Configuration & Sample Fallback Data
 *
 * Paano i-edit:
 * - Ang `githubUsername` ay kinukuha mula sa `src/config.js` para iisa lang ang papalitan mo.
 * - Ang `samplePushes` at `buildSampleContributions()` ay ginagamit lamang bilang malinaw na
 *   "sample data" fallback kapag down o rate-limited ang public GitHub API.
 */

import { siteConfig } from '../config'

export const githubConfig = {
  username: siteConfig.githubUsername, // EDIT ME sa src/config.js
  profileUrl: `https://github.com/${siteConfig.githubUsername}`,
  cacheTtlMs: 15 * 60 * 1000, // 15-minute client-side cache for fresher live activity
  maxPushes: 6,
  maxRepos: 6,
}

export const sampleProfile = {
  publicRepos: 20,
  followers: 11,
}

export function buildSampleContributions(days = 364) {
  const list = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const date = `${yyyy}-${mm}-${dd}`

    let count = 0
    if (i < 4) {
      count = 2 + (i % 3)
    } else if ((i * 7 + 3) % 5 === 0) {
      count = ((i * 3) % 8) + 1
    } else if (i % 4 === 0) {
      count = 1
    }

    list.push({ date, count })
  }

  return list
}

export const samplePushes = [
  {
    id: 'sample-1',
    repo: 'my-personal-portfolio',
    fullRepo: `${siteConfig.githubUsername}/my-personal-portfolio`,
    message: 'feat: add dedicated certifications page, wave theme transition & live visitor counter',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/my-personal-portfolio`,
    language: 'JavaScript',
  },
  {
    id: 'sample-2',
    repo: 'yaramay-website-2026',
    fullRepo: `${siteConfig.githubUsername}/yaramay-website-2026`,
    message: 'feat: refine agency service sections and mobile responsiveness',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/yaramay-website-2026`,
    language: 'PHP',
  },
  {
    id: 'sample-3',
    repo: 'AgosBank-System-TesdaProject',
    fullRepo: `${siteConfig.githubUsername}/AgosBank-System-TesdaProject`,
    message: 'feat: polish Java NC III banking simulation dashboard and account flows',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/AgosBank-System-TesdaProject`,
    language: 'Java',
  },
  {
    id: 'sample-4',
    repo: 'ArkilaCameraRental-Website',
    fullRepo: `${siteConfig.githubUsername}/ArkilaCameraRental-Website`,
    message: 'style: update equipment catalog cards and booking inquiry layout',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/ArkilaCameraRental-Website`,
    language: 'HTML',
  },
  {
    id: 'sample-5',
    repo: 'The-Ramayan-Sibs',
    fullRepo: `${siteConfig.githubUsername}/The-Ramayan-Sibs`,
    message: 'perf: optimize gallery media loading and editorial typography',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/The-Ramayan-Sibs`,
    language: 'JavaScript',
  },
]

export const sampleRepos = [
  {
    id: 'repo-1',
    name: 'my-personal-portfolio',
    description: 'Multi-page personal portfolio & digital CV with monochrome editorial UI and animations.',
    language: 'JavaScript',
    stars: 0,
    pushedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/my-personal-portfolio`,
  },
  {
    id: 'repo-2',
    name: 'yaramay-website-2026',
    description: 'Corporate IT agency website serving global and Middle East clients.',
    language: 'PHP',
    stars: 0,
    pushedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/yaramay-website-2026`,
  },
  {
    id: 'repo-3',
    name: 'AgosBank-System-TesdaProject',
    description: 'TESDA Java NC III banking simulation system with structured OOP workflows.',
    language: 'Java',
    stars: 0,
    pushedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    url: `https://github.com/${siteConfig.githubUsername}/AgosBank-System-TesdaProject`,
  },
]

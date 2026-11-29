import { describe, it, expect } from 'vitest'
import {
  projectsData,
  getProjectImages,
  normalizeExternalUrl,
  formatDisplayUrl,
} from '../../src/data/projects'

describe('projects helpers and data integrity', () => {
  it('normalizes bare domains and rejects unsafe protocols', () => {
    expect(normalizeExternalUrl('rozanatravels.com')).toBe('https://rozanatravels.com')
    expect(normalizeExternalUrl('  https://yaramay.online/  ')).toBe('https://yaramay.online/')
    expect(normalizeExternalUrl('javascript:alert(1)')).toBe('')
    expect(normalizeExternalUrl('')).toBe('')
  })

  it('formats display URLs cleanly without protocol or trailing slash', () => {
    expect(formatDisplayUrl('https://rozanatravels.com/')).toBe('rozanatravels.com')
    expect(formatDisplayUrl('https://prinnsipeeeee.github.io/AgosBank-System-TesdaProject/')).toBe(
      'prinnsipeeeee.github.io/AgosBank-System-TesdaProject'
    )
  })

  it('normalizes relative public image paths to root-relative paths and deduplicates', () => {
    const imgs = getProjectImages({
      title: 'Test',
      images: ['sibs-1.png', '/sibs-1.png', '/sibs-2.png', ''],
    })
    expect(imgs).toHaveLength(2)
    expect(imgs[0].src).toBe('/sibs-1.png')
    expect(imgs[1].src).toBe('/sibs-2.png')
  })

  it('contains zero placeholder descriptions or example.com links in production data', () => {
    expect(projectsData.length).toBeGreaterThanOrEqual(9)
    for (const project of projectsData) {
      expect(project.description.toLowerCase()).not.toContain('placeholder')
      expect(project.live).not.toContain('example.com')
      expect(getProjectImages(project).length).toBeGreaterThan(0)
    }
  })
})

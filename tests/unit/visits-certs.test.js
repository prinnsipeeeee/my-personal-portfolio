import { describe, it, expect } from 'vitest'
import { formatVisitCount } from '../../src/lib/visits.js'
import { certificationsData, getCertificationCategories } from '../../src/data/certifications.js'
import { calculateLongestStreak, buildActivityFeed } from '../../src/lib/github.js'

describe('Certifications, Visitor Counter & GitHub helpers', () => {
  it('formats visit counts cleanly and handles invalid values safely', () => {
    expect(formatVisitCount(0)).toBe('0')
    expect(formatVisitCount(142)).toBe('142')
    expect(formatVisitCount(12480)).toBe('12,480')
    expect(formatVisitCount(-5)).toBe('—')
    expect(formatVisitCount(null)).toBe('—')
    expect(formatVisitCount(undefined)).toBe('—')
  })

  it('extracts unique certification categories from certificationsData', () => {
    const categories = getCertificationCategories(certificationsData.items)
    expect(categories).toEqual(['Industry Immersion', 'TESDA NC III'])
    expect(certificationsData.items).toHaveLength(2)
  })

  it('computes longest GitHub contribution streak accurately', () => {
    expect(calculateLongestStreak([])).toBe(0)
    expect(
      calculateLongestStreak([
        { date: '2026-11-01', count: 2 },
        { date: '2026-11-02', count: 1 },
        { date: '2026-11-03', count: 0 },
        { date: '2026-11-04', count: 4 },
        { date: '2026-11-05', count: 3 },
        { date: '2026-11-06', count: 2 },
        { date: '2026-11-07', count: 0 },
      ])
    ).toBe(3)
  })

  it('falls back to live pushed repositories when PushEvents omit commit payloads', () => {
    const genericEvents = [
      { id: '1', repo: 'my-personal-portfolio', message: 'Pushed update to main', hasCommitMsg: false },
    ]
    const repos = [
      {
        id: 1,
        name: 'my-personal-portfolio',
        fullName: 'prinnsipeeeee/my-personal-portfolio',
        description: 'Multi-page personal portfolio',
        language: 'JavaScript',
        pushedAt: '2026-12-03T07:10:06Z',
        url: 'https://github.com/prinnsipeeeee/my-personal-portfolio',
      },
    ]

    const feed = buildActivityFeed(genericEvents, repos, 6)
    expect(feed).toHaveLength(1)
    expect(feed[0].message).toBe('Multi-page personal portfolio')
    expect(feed[0].repo).toBe('my-personal-portfolio')
  })
})

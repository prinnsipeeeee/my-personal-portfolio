import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers'

const ALL_ROUTES = [
  '/',
  '/about',
  '/web-development',
  '/video-editing',
  '/social-media',
  '/other-experience',
  '/certifications',
  '/skills-resume',
  '/contact',
]

test.describe('Multi-Page Final QA', () => {
  test('all 8 routes load with valid SEO meta, unique h1, loaded images, and zero errors', async ({ page }) => {
    const consoleErrors = []
    const pageErrors = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await mockGitHubAPIs(page, { mode: 'success' })
    await page.goto('/')

    // Verify SEO, Open Graph metadata, and Person JSON-LD schema
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page).toHaveTitle(/Prince Peñaflor/i)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/)
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.+/)
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', /.+/)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index/i)
    const ldJsonRaw = await page.locator('script[type="application/ld+json"]').textContent()
    const ldJson = JSON.parse(ldJsonRaw || '{}')
    expect(ldJson['@type']).toBe('Person')
    expect(ldJson.name).toContain('Prince')

    // Visit every dedicated page and confirm <h1> + zero overflow + zero errors
    for (const route of ALL_ROUTES) {
      await page.goto(route)
      await expect(page.locator('main h1')).toHaveCount(1)
      await expect(page.locator('main h1')).toBeVisible()

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(overflow, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(1)
    }

    // Verify visible images on /web-development load cleanly
    await page.goto('/web-development')
    const imgs = page.locator('#work img')
    const imgCount = await imgs.count()
    expect(imgCount).toBeGreaterThanOrEqual(9)
    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i)
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0), { timeout: 5000 })
        .toBe(true)
    }

    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })

  test('passes full-page axe scan in dark and light modes on Home and Web Development', async ({ page }) => {
    await mockGitHubAPIs(page, { mode: 'success' })
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator('html')).toHaveClass(/\bdark\b/)
    await runAxeScan(page)

    // Switch to light mode via visible theme toggle
    const toggles = page.locator('[data-testid="theme-toggle"]')
    const count = await toggles.count()
    for (let i = 0; i < count; i++) {
      if (await toggles.nth(i).isVisible()) {
        await toggles.nth(i).click()
        break
      }
    }
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/)
    await runAxeScan(page)

    // Verify /web-development in light mode as well
    await page.goto('/web-development')
    await runAxeScan(page)
  })

  test('keyboard-only navigation works with visible focus indicators across modal and skip link', async ({ page }) => {
    await mockGitHubAPIs(page, { mode: 'success' })
    await page.goto('/web-development')

    // First Tab lands on skip-to-content link with visible focus outline
    await page.keyboard.press('Tab')
    const skipLink = page.locator('a.skip-link')
    await expect(skipLink).toBeFocused()
    const focusStyle = await skipLink.evaluate((el) => {
      const style = getComputedStyle(el)
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth }
    })
    expect(focusStyle.outlineStyle).not.toBe('none')
    expect(focusStyle.outlineWidth).not.toBe('0px')

    // Activate skip link -> moves focus to #main-content
    await page.keyboard.press('Enter')
    await expect(page.locator('#main-content')).toBeFocused()

    // Focus a project card trigger via keyboard and open/close modal using Enter & Escape
    const firstRow = page.locator('[data-testid="work-row"]').first()
    await firstRow.scrollIntoViewIfNeeded()
    await firstRow.focus()
    await expect(firstRow).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('[data-testid="project-modal"]')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-testid="project-modal"]')).toHaveCount(0)
    await expect(firstRow).toBeFocused()
  })

  test('respects prefers-reduced-motion: reduce with zero stuck opacity-0 content', async ({ page }) => {
    await mockGitHubAPIs(page, { mode: 'success' })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/skills-resume')

    const scrollBehavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)
    expect(scrollBehavior).toBe('auto')

    const hiddenContent = await page.evaluate(() => {
      const targets = document.querySelectorAll('section h1, section h2, section p, footer p')
      const stuck = []
      for (const el of targets) {
        let cur = el
        while (cur && cur !== document.body) {
          const op = parseFloat(getComputedStyle(cur).opacity)
          if (op < 0.99) {
            stuck.push({ tag: el.tagName, text: el.textContent?.slice(0, 40), opacity: op })
            break
          }
          cur = cur.parentElement
        }
      }
      return stuck
    })
    expect(hiddenContent).toEqual([])
  })

  test('handles blank optional fields and extra-long strings without crash or horizontal overflow', async ({ page }) => {
    const consoleErrors = []
    const pageErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.addInitScript(() => {
      window.__PORTFOLIO_TEST_OVERRIDES__ = {
        projects: [
          {
            id: 'long-project',
            title: 'UltraLongLandingPageProjectTitleWithoutAnyNaturalBreakPointsForStressTesting',
            type: 'landing',
            role: '',
            year: '',
            stack: ['HTML5', 'VeryLongCustomToolingIdentifierName'],
            description:
              'Stress-testing long unbroken URLs like https://example.com/very/long/path/that/must/not/cause/horizontal/overflow/on/mobile/devices',
            image: '',
            live: '',
            repo: '',
          },
        ],
      }
    })

    await mockGitHubAPIs(page, { mode: 'empty' })
    await page.goto('/web-development')

    for (const width of [375, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.waitForTimeout(100)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(overflow, `Horizontal overflow at ${width}px with stress data`).toBeLessThanOrEqual(1)
    }

    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })
})

import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Multi-page Sidebar, MobileNav, and Layout shell', () => {
  test.beforeEach(async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/')
  })

  test('shows sidebar on desktop and mobile topbar on tablet/mobile', async ({ page, viewport }) => {
    const isDesktop = (viewport?.width ?? 1280) >= 1024
    const sidebar = page.getByTestId('desktop-sidebar')
    const topbar = page.getByTestId('mobile-topbar')

    if (isDesktop) {
      await expect(sidebar).toBeVisible()
      await expect(topbar).toBeHidden()
    } else {
      await expect(sidebar).toBeHidden()
      await expect(topbar).toBeVisible()
    }
  })

  test('desktop sidebar navigates across dedicated pages with active aria-current="page"', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 1280) < 1024, 'Desktop sidebar test')

    const nav = page.getByTestId('desktop-sidebar').getByRole('navigation', { name: 'Primary' })
    await expect(nav.getByRole('link', { name: /Home/i })).toHaveAttribute('aria-current', 'page')

    // Navigate to Web Dev page
    const webLink = nav.getByRole('link', { name: /Web Dev/i })
    await webLink.click()
    await expect(page).toHaveURL(/\/web-development$/)
    await expect(webLink).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('#work')).toBeVisible()

    // Navigate to Video Editing page
    const videoLink = nav.getByRole('link', { name: /Video Editing/i })
    await videoLink.click()
    await expect(page).toHaveURL(/\/video-editing$/)
    await expect(videoLink).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('#video-editing')).toBeVisible()

    // Navigate to Other Work page
    const otherLink = nav.getByRole('link', { name: /Other Work/i })
    await otherLink.click()
    await expect(page).toHaveURL(/\/other-experience$/)
    await expect(otherLink).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('#other-experience')).toBeVisible()

    // Navigate to Contact page
    const contactLink = nav.getByRole('link', { name: /Contact/i })
    await contactLink.click()
    await expect(page).toHaveURL(/\/contact$/)
    await expect(contactLink).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('#contact')).toBeVisible()
  })

  test('mobile drawer opens, traps focus, closes via Escape returning focus, and navigates on link click', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 1280) >= 1024, 'Mobile/Tablet drawer test')

    const menuBtn = page.getByTestId('mobile-menu-button')
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false')

    await menuBtn.click()
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'true')
    const drawer = page.getByTestId('mobile-drawer')
    await expect(drawer).toBeVisible()

    // Focus stays trapped inside drawer across Tab presses
    await expect
      .poll(() =>
        page.evaluate(() => {
          const d = document.getElementById('mobile-drawer')
          return d ? d.contains(document.activeElement) : false
        })
      )
      .toBe(true)

    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab')
      const inside = await page.evaluate(() => {
        const d = document.getElementById('mobile-drawer')
        return d ? d.contains(document.activeElement) : false
      })
      expect(inside).toBe(true)
    }

    // Escape closes drawer and restores focus to menu button
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false')
    await expect(menuBtn).toBeFocused()

    // Reopen and click a route link -> closes drawer and navigates cleanly
    await menuBtn.click()
    await expect(drawer).toBeVisible()
    await drawer.getByRole('link', { name: /Web Dev/i }).click()
    await expect(drawer).toBeHidden()
    await expect(page).toHaveURL(/\/web-development$/)
    await expect(page.locator('#work')).toBeVisible()
  })

  test('skip-to-content link focuses main landmark via keyboard', async ({ page }) => {
    await page.keyboard.press('Tab')
    const skipLink = page.getByRole('link', { name: /Skip to main content/i })
    await expect(skipLink).toBeFocused()
    await page.keyboard.press('Enter')
    const main = page.locator('#main-content')
    await expect(main).toBeVisible()
  })

  test('has no horizontal overflow at 375px, 768px, and 1280px', async ({ page }) => {
    for (const width of [375, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )
      expect(overflow, `Horizontal overflow at ${width}px`).toBeLessThanOrEqual(0)
    }
  })

  test('passes axe scan on layout shell', async ({ page }) => {
    await runAxeScan(page)
  })
})

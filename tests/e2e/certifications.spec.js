import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Certifications page and Visitor Counter toggle', () => {
  test('renders dedicated Certifications page with cards, category filters, modal, and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/certifications')

    const section = page.locator('#certifications')
    await expect(section.locator('h1')).toBeVisible()
    await expect(page.getByTestId('certifications-stats')).toContainText('361 hrs')

    const cards = page.getByTestId('cert-card')
    await expect(cards).toHaveCount(2)
    await expect(section).toContainText('Supervised Industry Learning (SIL)')
    await expect(section).toContainText('SpringValleyTech Corp.')
    await expect(section).toContainText('Programming (Java) NC III — Competency Training')
    await expect(section).toContainText('CIICC')

    // Filter by category
    await section.getByRole('tab', { name: /TESDA NC III/i }).click()
    await expect(cards).toHaveCount(1)
    await section.getByRole('tab', { name: /All/i }).click()
    await expect(cards).toHaveCount(2)

    // Open Certificate Detail Modal and close via Escape
    const firstTrigger = page.getByTestId('cert-card-trigger').first()
    await firstTrigger.click()
    const modal = page.getByTestId('cert-modal')
    await expect(modal).toBeVisible()
    await expect(modal).toContainText('SpringValleyTech Corp.')
    await page.keyboard.press('Escape')
    await expect(modal).toBeHidden()

    // Zero horizontal overflow and zero serious/critical axe issues
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(1)
    await runAxeScan(page)
  })

  test('visitor counter toggle shows live count, toggles visibility with persistence, and works across viewports', async ({ page, viewport }) => {
    await mockGitHubAPIs(page)
    await page.goto('/')

    const isDesktop = (viewport?.width ?? 1280) >= 1024
    if (!isDesktop) {
      await page.getByTestId('mobile-menu-button').click()
      await expect(page.getByTestId('mobile-drawer')).toBeVisible()
    }

    const container = isDesktop ? page.getByTestId('desktop-sidebar') : page.getByTestId('mobile-drawer')
    const toggle = container.getByTestId('visitor-counter-toggle')
    const panel = container.getByTestId('visitor-counter-panel')

    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(panel).toBeVisible()
    await expect(container.getByTestId('visitor-counter-value')).toHaveText('142')

    // Toggle OFF -> hides panel and persists across reload
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(panel).toHaveCount(0)

    await page.reload()
    if (!isDesktop) {
      await page.getByTestId('mobile-menu-button').click()
      await expect(page.getByTestId('mobile-drawer')).toBeVisible()
    }
    const containerAfter = isDesktop ? page.getByTestId('desktop-sidebar') : page.getByTestId('mobile-drawer')
    const toggleAfter = containerAfter.getByTestId('visitor-counter-toggle')
    await expect(toggleAfter).toHaveAttribute('aria-expanded', 'false')
    await expect(containerAfter.getByTestId('visitor-counter-panel')).toHaveCount(0)

    // Toggle back ON -> restores live visitor count cleanly
    await toggleAfter.click()
    await expect(toggleAfter).toHaveAttribute('aria-expanded', 'true')
    await expect(containerAfter.getByTestId('visitor-counter-value')).toHaveText('142')
  })
})

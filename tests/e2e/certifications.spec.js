import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Certifications page and Visitor Counter toggle', () => {
  test('renders filter-free certificate image cards (title only) with zoom-in description modal and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/certifications')

    const section = page.locator('#certifications')
    await expect(section.locator('h1')).toBeVisible()

    // No category filter tabs — all certificates showcased together
    await expect(section.getByRole('tab')).toHaveCount(0)

    const cards = page.getByTestId('cert-card')
    const cardCount = await cards.count()
    expect(cardCount).toBeGreaterThanOrEqual(2)
    await expect(cards.first()).toContainText('Supervised Industry Learning (SIL)')

    // Description is hidden from the card face and shown inside the zoom modal on click
    await expect(cards.first()).not.toContainText('SpringValleyTech Corp.')

    // Verify all visible certificate images load cleanly
    const imgs = section.locator('article img')
    const imgCount = await imgs.count()
    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i)
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0), { timeout: 5000 })
        .toBe(true)
    }

    // Click first card -> opens zoom-in modal with description, zoom toggle, and next/prev navigation
    const pad = (n) => String(n).padStart(2, '0')
    const firstTrigger = page.getByTestId('cert-card-trigger').first()
    await firstTrigger.click()
    const modal = page.getByTestId('cert-modal')
    await expect(modal).toBeVisible()
    await expect(modal.getByTestId('cert-modal-counter')).toHaveText(`01 / ${pad(cardCount)}`)
    await expect(modal.getByTestId('cert-modal-description')).toContainText('SpringValleyTech Corp.')

    // Verify Prev / Next arrows are positioned centered vertically on the left & right sides of the stage
    const stageBox = await modal.getByTestId('cert-modal-stage').boundingBox()
    const prevBox = await modal.getByTestId('cert-modal-prev').boundingBox()
    const nextBox = await modal.getByTestId('cert-modal-next').boundingBox()
    expect(stageBox && prevBox && nextBox).toBeTruthy()
    const stageMidY = stageBox.y + stageBox.height / 2
    const stageMidX = stageBox.x + stageBox.width / 2
    expect(Math.abs(prevBox.y + prevBox.height / 2 - stageMidY)).toBeLessThan(8)
    expect(Math.abs(nextBox.y + nextBox.height / 2 - stageMidY)).toBeLessThan(8)
    expect(prevBox.x).toBeLessThan(stageMidX)
    expect(nextBox.x).toBeGreaterThan(stageMidX)

    // Toggle zoom in and out
    const zoomBtn = modal.getByTestId('cert-modal-zoom')
    await expect(zoomBtn).toHaveAttribute('aria-pressed', 'false')
    await zoomBtn.click()
    await expect(zoomBtn).toHaveAttribute('aria-pressed', 'true')
    await zoomBtn.click()
    await expect(zoomBtn).toHaveAttribute('aria-pressed', 'false')

    // Next certificate inside zoom modal
    await modal.getByTestId('cert-modal-next').click()
    await expect(modal.getByTestId('cert-modal-counter')).toHaveText(`02 / ${pad(cardCount)}`)
    await expect(modal.getByTestId('cert-modal-description')).toContainText('CIICC')

    // Escape closes modal cleanly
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

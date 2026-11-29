import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Contact page and Footer', () => {
  test.beforeEach(async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/contact')
  })

  test('renders mailto inquiry pills with encoded subject and body, Copy button, and safe external socials', async ({ page }) => {
    const contact = page.locator('#contact')
    await expect(contact).toBeVisible()

    // Check every inquiry pill has valid encoded mailto: href
    const pills = contact.getByTestId('project-type-pill')
    const count = await pills.count()
    expect(count).toBeGreaterThanOrEqual(4)

    for (let i = 0; i < count; i++) {
      const href = await pills.nth(i).getAttribute('href')
      expect(href).toMatch(/^mailto:[^?]+\?subject=[^&]+&body=.+/)
      expect(href).not.toMatch(/\s/)
    }

    // Copy email button switches text to "Copied"
    const copyBtn = contact.getByTestId('contact-copy-email')
    await copyBtn.click()
    await expect(copyBtn).toContainText('Copied')

    // External social links include GitHub, LinkedIn, and Facebook safely
    const socials = contact.getByTestId('contact-social-link')
    const socialCount = await socials.count()
    expect(socialCount).toBe(3)
    await expect(contact).toContainText('GitHub')
    await expect(contact).toContainText('LinkedIn')
    await expect(contact).toContainText('Facebook')
    for (let i = 0; i < socialCount; i++) {
      await expect(socials.nth(i)).toHaveAttribute('target', '_blank')
      await expect(socials.nth(i)).toHaveAttribute('rel', 'noopener noreferrer')
    }

    await runAxeScan(page, { include: '#contact' })
  })

  test('footer displays current year, professional identity, decorative outline name, and Back to top works', async ({ page }) => {
    const footer = page.locator('footer[role="contentinfo"]')
    await footer.scrollIntoViewIfNeeded()

    const currentYear = String(new Date().getFullYear())
    await expect(footer.getByTestId('footer-copyright')).toContainText(currentYear)
    await expect(footer.getByTestId('footer-identity')).toContainText(/Front-End Web Developer/i)
    await expect(footer.getByTestId('footer-giant-name')).toHaveAttribute('aria-hidden', 'true')

    await runAxeScan(page, { include: 'footer' })

    // Back to top button scrolls viewport back to top
    await footer.getByTestId('footer-back-to-top').click()
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeLessThan(40)
  })
})

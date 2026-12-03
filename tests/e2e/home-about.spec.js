import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Home and About pages', () => {
  test.beforeEach(async ({ page }) => {
    await mockGitHubAPIs(page)
  })

  test('Home page displays comprehensive identity, directory cards, and working CTAs', async ({ page }) => {
    await page.goto('/')

    const home = page.locator('#home')
    await expect(home.locator('h1')).toContainText(/Prince/i)
    await expect(home.locator('h1')).toContainText(/Peñaflor/i)
    await expect(home.locator('h1')).toContainText(/Front-End Web Developer/i)
    await expect(home.locator('h1')).toContainText(/Creative Professional/i)

    // Directory provides quick multi-page navigation cards (including Certifications)
    await expect(page.getByTestId('home-directory').locator('a')).toHaveCount(7)

    // Download CV link points to reachable PDF
    const cvLink = page.getByTestId('home-cta-cv')
    await expect(cvLink).toHaveAttribute('href', /^\/.*\.pdf$/i)
    await expect(cvLink).toHaveAttribute('download', '')
    const cvHref = await cvLink.getAttribute('href')
    const cvResponse = await page.request.get(encodeURI(cvHref))
    expect(cvResponse.ok(), `CV file at ${cvHref} returned ${cvResponse.status()}`).toBe(true)

    // Explore Web Work CTA navigates to dedicated Web Development page
    await page.getByTestId('home-cta-work').click()
    await expect(page).toHaveURL(/\/web-development$/)
    await expect(page.locator('#work')).toBeVisible()
  })

  test('About page displays bio, work attitude values, quick facts, and loaded portrait image', async ({ page }) => {
    await page.goto('/about')

    const about = page.locator('#about')
    await expect(about).toBeVisible()
    await expect(about.locator('h1')).toBeVisible()
    await expect(about).toContainText(/Quick facts/i)
    await expect(about).toContainText(/Antipolo City/i)
    await expect(about).toContainText(/3\+ years/i)

    const img = about.locator('img')
    await expect(img).toBeVisible()
    const alt = await img.getAttribute('alt')
    expect(alt && alt.trim().length).toBeGreaterThan(5)

    await expect
      .poll(async () => img.evaluate((el) => el.complete && el.naturalWidth > 0))
      .toBe(true)

    await expect(page.locator('#work-attitude')).toContainText(/Clear Communication/i)
    await expect(page.locator('#work-attitude')).toContainText(/Willingness to Learn/i)

    await runAxeScan(page)
  })
})

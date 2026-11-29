import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Skills & Resume page', () => {
  test('renders Technical, Creative, and Professional skill pillars, tools, and Download CV', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/skills-resume')

    // Downloadable PDF CV link
    const cvBtn = page.getByTestId('resume-download-cv')
    await expect(cvBtn).toBeVisible()
    await expect(cvBtn).toHaveAttribute('href', /^\/.*\.pdf$/i)
    await expect(cvBtn).toHaveAttribute('download', '')

    // Three core capability pillars
    await expect(page.getByTestId('skill-pillar-technical')).toContainText('Front-End Web Development')
    await expect(page.getByTestId('skill-pillar-technical')).toContainText('Responsive Web Design')
    await expect(page.getByTestId('skill-pillar-creative')).toContainText('Video Editing')
    await expect(page.getByTestId('skill-pillar-creative')).toContainText('Social Media Content Creation')
    await expect(page.getByTestId('skill-pillar-professional')).toContainText('Communication Skills')
    await expect(page.getByTestId('skill-pillar-professional')).toContainText('Adaptability')

    // Supporting technologies section
    const stack = page.locator('#stack')
    await stack.scrollIntoViewIfNeeded()
    await expect(page.getByTestId('stack-group-core')).toBeVisible()
    await expect(page.getByTestId('stack-group-tooling')).toContainText('Google Play Store')
    await expect(page.getByTestId('stack-group-tooling')).toContainText('Apple App Store')
    await expect(page.getByTestId('stack-group-tooling')).toContainText('Antigravity')
    await expect(page.getByTestId('stack-group-also-work-with')).toBeVisible()

    await runAxeScan(page, { include: '#skills-resume' })
    await runAxeScan(page, { include: '#stack' })
  })

  test('hides empty tool groups and handles long skill names without overflow', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.addInitScript(() => {
      window.__PORTFOLIO_TEST_OVERRIDES__ = {
        skills: {
          groups: [
            {
              id: 'empty-group',
              label: 'Should Stay Hidden',
              emphasis: 'standard',
              skills: [],
            },
            {
              id: 'single',
              label: 'Single Skill Group',
              emphasis: 'primary',
              description: 'Testing 1 item.',
              skills: [
                {
                  name: 'SupercalifragilisticexpialidociousUltraLongFrontEndFrameworkNameWithoutSpaces2026',
                  icon: null,
                  note: '',
                },
              ],
            },
          ],
        },
      }
    })

    await page.goto('/skills-resume')
    const stack = page.locator('#stack')
    await stack.scrollIntoViewIfNeeded()

    await expect(page.getByTestId('stack-group-empty-group')).toHaveCount(0)
    await expect(page.getByTestId('stack-group-single')).toBeVisible()

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
})

import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Video Editing, Social Media, and Other Work Experiences pages', () => {
  test('Video Editing page renders all 4 playable church Reels with preload="metadata" and click-to-load embed support', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/video-editing')

    await expect(page.locator('#video-editing h1')).toBeVisible()
    await expect(page.getByTestId('video-sample-card')).toHaveCount(4)

    const players = page.getByTestId('video-native-player')
    await expect(players).toHaveCount(4)
    await expect(players.first()).toHaveAttribute('preload', 'metadata')
    await expect(players.first()).toHaveAttribute('controls', '')
    await expect(page.locator('#video-editing')).toContainText('Takot Ka Pa Ba Sa Persecution?')
    await expect(page.locator('#video-editing')).toContainText('Jesus Is The Light')
    await runAxeScan(page)

    // Verify click-to-load YouTube facade still works when embedUrl is configured
    await page.addInitScript(() => {
      window.__PORTFOLIO_TEST_OVERRIDES__ = {
        videoEditing: {
          intro: 'Embed check',
          capabilities: ['Pacing & Cuts'],
          samples: [
            {
              id: 'embed-vid',
              title: 'YouTube Embed Sample',
              category: 'Reel',
              aspectRatio: '9/16',
              role: 'Video Editor',
              editingStyle: 'Vertical hook',
              techniques: ['Subtitles'],
              description: 'Testing click-to-load YouTube facade.',
              videoSrc: '',
              embedUrl: 'https://youtu.be/dQw4w9WgXcQ',
              isPlaceholder: false,
            },
          ],
        },
      }
    })

    await page.goto('/video-editing')
    await expect(page.getByTestId('video-embed-iframe')).toHaveCount(0)
    await page.getByTestId('video-embed-facade').click()
    await expect(page.getByTestId('video-embed-iframe')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
    )
  })

  test('Social Media page renders all 3 real landscape Facebook pages with working lightbox and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/social-media')

    const section = page.locator('#social-media')
    await expect(section.locator('h1')).toBeVisible()
    await expect(page.getByTestId('social-project-card')).toHaveCount(3)
    await expect(section).toContainText('Smart Mappia')
    await expect(section).toContainText('Rozana Tours & Travels')
    await expect(section).toContainText('Kagawad Albert Peñaflor')

    const shotBtns = page.getByTestId('social-screenshot-btn')
    await expect(shotBtns).toHaveCount(3)

    // Verify all 3 landscape screenshots actually load with naturalWidth > 0
    for (let i = 0; i < 3; i++) {
      const img = shotBtns.nth(i).locator('img')
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true)
    }

    await runAxeScan(page)

    // Open lightbox on first page screenshot and close via Escape
    await shotBtns.first().click()
    const lightbox = page.getByTestId('social-lightbox')
    await expect(lightbox).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(lightbox).toBeHidden()
  })

  test('Other Work Experiences page presents all 3 roles with real loaded photos and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/other-experience')

    const section = page.locator('#other-experience')
    await expect(section.locator('h1')).toBeVisible()

    await expect(page.getByTestId('other-role-kiddie-pool-organizer')).toContainText(
      'Kiddie Pool Playground Organizer'
    )
    await expect(page.getByTestId('other-role-live-seller')).toContainText('Live Seller')
    await expect(page.getByTestId('other-role-tricycle-driver')).toContainText('Tricycle Driver')

    const photos = section.locator('article img')
    await expect(photos).toHaveCount(3)
    for (let i = 0; i < 3; i++) {
      const img = photos.nth(i)
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true)
    }

    await runAxeScan(page)
  })
})

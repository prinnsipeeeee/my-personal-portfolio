import { test, expect } from '@playwright/test'
import { mockGitHubAPIs, runAxeScan } from '../helpers.js'

test.describe('Video Editing, Social Media, and Other Work Experiences pages', () => {
  test('Video Editing page renders sample slots, native video player, click-to-load embed, and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/video-editing')

    await expect(page.locator('#video-editing h1')).toBeVisible()
    await expect(page.getByTestId('video-sample-card')).toHaveCount(3)
    await expect(page.getByTestId('video-placeholder-stage')).toHaveCount(3)
    await runAxeScan(page)

    // Verify native HTML5 <video> with preload="metadata" AND click-to-load embed facade
    await page.addInitScript(() => {
      window.__PORTFOLIO_TEST_OVERRIDES__ = {
        videoEditing: {
          intro: 'Test video samples',
          capabilities: ['Pacing & Cuts'],
          samples: [
            {
              id: 'native-vid',
              title: 'Native MP4 Sample',
              category: 'Promo',
              aspectRatio: '16/9',
              role: 'Video Editor',
              editingStyle: 'Fast cuts',
              techniques: ['Color Grading'],
              description: 'Testing native video element.',
              videoSrc: '/videos/sample.mp4',
              embedUrl: '',
              isPlaceholder: false,
            },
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
    const nativePlayer = page.getByTestId('video-native-player')
    await expect(nativePlayer).toBeVisible()
    await expect(nativePlayer).toHaveAttribute('preload', 'metadata')
    await expect(nativePlayer).toHaveAttribute('controls', '')

    // Facade renders first (no eager iframe loaded), then clicking loads iframe
    await expect(page.getByTestId('video-embed-iframe')).toHaveCount(0)
    await page.getByTestId('video-embed-facade').click()
    await expect(page.getByTestId('video-embed-iframe')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
    )
  })

  test('Social Media page renders content slots, screenshot lightbox when populated, and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/social-media')

    await expect(page.locator('#social-media h1')).toBeVisible()
    await expect(page.getByTestId('social-project-card')).toHaveCount(3)
    await expect(page.getByTestId('social-placeholder-frame')).toHaveCount(3)
    await runAxeScan(page)

    // Verify real screenshot rendering and accessible lightbox modal
    await page.addInitScript(() => {
      window.__PORTFOLIO_TEST_OVERRIDES__ = {
        socialMedia: {
          intro: 'Social media showcase',
          coreActivities: [{ title: 'Content Creation', detail: 'Daily visuals' }],
          projects: [
            {
              id: 'real-social',
              title: 'Sample Campaign Outputs',
              platform: 'Facebook',
              role: 'Social Media Manager',
              period: '2026',
              description: 'Testing landscape page screenshot and lightbox.',
              responsibilities: ['Created weekly promotional posts.'],
              screenshot: '/rozana-1.png',
              screenshots: ['/rozana-2.png'],
              isPlaceholder: false,
            },
          ],
        },
      }
    })

    await page.goto('/social-media')
    const shotBtns = page.getByTestId('social-screenshot-btn')
    await expect(shotBtns).toHaveCount(1)
    await shotBtns.first().click()

    const lightbox = page.getByTestId('social-lightbox')
    await expect(lightbox).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(lightbox).toBeHidden()
  })

  test('Other Work Experiences page presents all 3 roles with photo slots clearly and passes axe', async ({ page }) => {
    await mockGitHubAPIs(page)
    await page.goto('/other-experience')

    const section = page.locator('#other-experience')
    await expect(section.locator('h1')).toBeVisible()

    await expect(page.getByTestId('other-role-kiddie-pool-organizer')).toContainText(
      'Kiddie Pool Playground Organizer'
    )
    await expect(page.getByTestId('other-role-live-seller')).toContainText('Live Seller')
    await expect(page.getByTestId('other-role-tricycle-driver')).toContainText('Tricycle Driver')
    await expect(page.getByTestId('other-photo-placeholder')).toHaveCount(3)

    await runAxeScan(page)
  })
})

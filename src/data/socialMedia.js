/**
 * Social Media Management Portfolio Data
 *
 * Paano maglagay ng actual page screenshot mo (landscape 16:9 default):
 * 1. Ilagay ang landscape screenshot ng page sa `public/social/` (hal. `public/social/page-01.png`).
 * 2. Ilagay ang path sa `screenshot: '/social/page-01.png'` (o `screenshots: [...]` kung higit sa isa).
 * 3. Palitan ang `// EDIT ME` fields at gawing `isPlaceholder: false`.
 */

export const socialMediaData = {
  intro:
    'Practical experience managing social media pages, preparing consistent posts and Reels, and communicating clearly with online audiences and inquiries.',
  coreActivities: [
    {
      title: 'Content Creation & Posting',
      detail: 'Preparing visual posts, Reels, and captions to keep pages active and organized.',
    },
    {
      title: 'Page Management & Consistency',
      detail: 'Maintaining clear page layout, timely announcements, and approachable messaging.',
    },
    {
      title: 'Audience Communication',
      detail: 'Responding politely and promptly to comments, messages, and inquiries.',
    },
  ],
  projects: [
    {
      id: 'social-sample-01',
      title: 'Page Feed & Content Management', // EDIT ME: Palitan ng pangalan ng page
      platform: 'Facebook Page', // EDIT ME
      role: 'Social Media Manager', // EDIT ME
      period: '2025 – 2026', // EDIT ME
      description:
        'Managed regular page posts, announcements, and content updates to keep followers informed and engaged.', // EDIT ME
      responsibilities: [
        'Published scheduled posts, Reels, and event updates consistently.',
        'Wrote clear captions and maintained an approachable page voice.',
        'Monitored comments and responded to audience inquiries promptly.',
      ],
      screenshot: '', // EDIT ME: Landscape screenshot ng page (hal. '/social/page-01.png')
      screenshots: [], // Optional extra screenshots
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshot na
    },
    {
      id: 'social-sample-02',
      title: 'Promotional Content & Announcements', // EDIT ME
      platform: 'Facebook / Instagram', // EDIT ME
      role: 'Content Creator', // EDIT ME
      period: '2025 – 2026', // EDIT ME
      description:
        'Created promotional posts, visual graphics, and timely announcements tailored for clear mobile and desktop viewing.', // EDIT ME
      responsibilities: [
        'Designed simple announcement visuals and readable post layouts.',
        'Structured captions with clear dates, details, and calls to action.',
        'Updated content quickly based on feedback and event changes.',
      ],
      screenshot: '', // EDIT ME: hal. '/social/page-02.png'
      screenshots: [],
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshot na
    },
    {
      id: 'social-sample-03',
      title: 'Community & Live Audience Engagement', // EDIT ME
      platform: 'Facebook Live / Messenger', // EDIT ME
      role: 'Page Coordinator', // EDIT ME
      period: '2025 – 2026', // EDIT ME
      description:
        'Supported live posts, answered viewer questions in real time, and followed up on inquiries cleanly across channels.', // EDIT ME
      responsibilities: [
        'Promoted live sessions and engaged with active comments.',
        'Organized incoming buyer and community questions clearly.',
        'Maintained friendly, accurate, and dependable communication.',
      ],
      screenshot: '', // EDIT ME: hal. '/social/page-03.png'
      screenshots: [],
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshot na
    },
  ],
}

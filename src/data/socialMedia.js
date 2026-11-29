/**
 * Social Media Management Portfolio Data
 *
 * Paano maglagay ng actual screenshots at outputs mo:
 * 1. Ilagay ang screenshots ng posts, page feed, o campaign outputs sa `public/social/`
 *    (hal. `public/social/campaign-1.png`, `public/social/campaign-2.png`).
 * 2. I-update ang `screenshots: ['/social/campaign-1.png', ...]` sa bawat entry sa ibaba.
 * 3. Palitan ang `// EDIT ME` descriptions ng tunay mong responsibilities at gawing `isPlaceholder: false`.
 *
 * PAALALA: Walang inimbentong brand, client, o fake follower stats dito — malinaw na placeholder slots
 * ang mga ito na handa na para sa aktwal mong social media screenshots.
 */

export const socialMediaData = {
  intro:
    'Practical experience managing social media pages, creating consistent visual and written content, and engaging directly with online audiences and customers.',
  coreActivities: [
    {
      title: 'Content Creation & Scheduling',
      detail: 'Designing clean post visuals, preparing captions, and keeping feeds active and organized.',
    },
    {
      title: 'Page Management & Brand Voice',
      detail: 'Maintaining clear, approachable messaging aligned with the page or business goals.',
    },
    {
      title: 'Audience & Customer Communication',
      detail: 'Responding promptly to comments and inbox inquiries to build trust and guide buyers.',
    },
  ],
  projects: [
    {
      id: 'social-sample-01',
      title: 'Page Content & Feed Management (Sample Slot)', // EDIT ME: Palitan ng pangalan ng page/campaign mo
      platform: 'Facebook / Instagram', // EDIT ME
      role: 'Social Media Manager & Content Creator', // EDIT ME
      period: 'Add dates', // EDIT ME: hal. '2025 – 2026'
      description:
        'Ready-to-fill slot for your real social media page management screenshots—such as feed layout, scheduled posts, or promotional announcements.', // EDIT ME
      responsibilities: [
        'Planned and published regular posts tailored to the page audience.', // EDIT ME
        'Designed simple promotional graphics and wrote clear, readable captions.', // EDIT ME
        'Monitored comments and replied to incoming inquiries politely and promptly.', // EDIT ME
      ],
      screenshots: [], // EDIT ME: hal. ['/social/page-feed-1.png', '/social/page-post-2.png']
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshots na
    },
    {
      id: 'social-sample-02',
      title: 'Promotional Campaign & Visual Posts (Sample Slot)', // EDIT ME
      platform: 'Facebook / TikTok', // EDIT ME
      role: 'Content Creator', // EDIT ME
      period: 'Add dates', // EDIT ME
      description:
        'Ready-to-fill slot for product promos, event announcements, or visual carousel posts you created and published.', // EDIT ME
      responsibilities: [
        'Created eye-catching announcement graphics and short-form promotional posts.', // EDIT ME
        'Organized post copy with clear calls to action for inquiries and orders.', // EDIT ME
        'Coordinated updates and visual revisions based on audience feedback.', // EDIT ME
      ],
      screenshots: [], // EDIT ME: hal. ['/social/promo-1.png', '/social/promo-2.png']
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshots na
    },
    {
      id: 'social-sample-03',
      title: 'Community Engagement & Live Promotion (Sample Slot)', // EDIT ME
      platform: 'Facebook Live / Messenger', // EDIT ME
      role: 'Page Coordinator & Live Presenter', // EDIT ME
      period: 'Add dates', // EDIT ME
      description:
        'Ready-to-fill slot showcasing real screenshots of live selling promos, customer engagement threads, or community updates.', // EDIT ME
      responsibilities: [
        'Promoted upcoming sessions and answered viewer questions in real time.', // EDIT ME
        'Followed up with interested buyers and organized customer inquiries clearly.', // EDIT ME
        'Kept communication friendly, accurate, and dependable across channels.', // EDIT ME
      ],
      screenshots: [], // EDIT ME: hal. ['/social/engagement-1.png']
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag may actual screenshots na
    },
  ],
}

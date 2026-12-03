import { contactData } from './contact'

export const profileData = {
  name: 'Prince Peñaflor',
  firstName: 'Prince',
  lastName: 'Peñaflor',
  initials: 'PP',
  title: 'Front-End Web Developer',
  identityLine: 'Front-End Web Developer | Creative Professional | Versatile and Adaptable',
  tagline:
    'Building clean, responsive websites, engaging digital content, and dependable results across technical, creative, and customer-facing roles.',
  taglinePrefix: 'Front-End Web Developer,',
  taglineAccent: 'creative builder,',
  taglineSuffix: 'and adaptable problem-solver ready for any team environment.',
  currently:
    'Open to Front-End Web Development, Creative, Social Media & Customer-Facing roles',
  cvPath: '/Prince_Albert_Cinco_Peñaflor_CV.pdf',
  location: contactData.location,
  timezone: contactData.timezone,
  timezoneLabel: contactData.timezoneLabel,
  availability: contactData.availability,
  email: contactData.email,
  socials: contactData.socials,

  highlights: [
    { label: 'Programming', value: '3+ Years', detail: 'Web UI, front-end & full-stack systems' },
    { label: 'Web Projects', value: '9 Shipped', detail: 'Client landing pages & web systems' },
    { label: 'Creative Scope', value: 'Video & Social', detail: 'Video editing & social media management' },
    { label: 'Work Ethic', value: 'Adaptable', detail: 'Technical, creative & customer-facing roles' },
  ],

  directoryCards: [
    {
      num: '01',
      to: '/web-development',
      title: 'Web Development',
      subtitle: 'Front-end interfaces, responsive client sites & web systems',
      meta: '9 live projects + GitHub activity',
      cta: 'Explore web work',
    },
    {
      num: '02',
      to: '/video-editing',
      title: 'Video Editing',
      subtitle: 'Vertical church Reels, service highlights, captions & smooth pacing',
      meta: '9:16 Church Reels showcase',
      cta: 'Watch church reels',
    },
    {
      num: '03',
      to: '/social-media',
      title: 'Social Media Management',
      subtitle: 'Content creation, posting consistency & audience communication',
      meta: 'Screenshots & campaign outputs',
      cta: 'View social media work',
    },
    {
      num: '04',
      to: '/other-experience',
      title: 'Other Work Experiences',
      subtitle: 'Kiddie Pool Organizer, Live Seller & Tricycle Driver — real-world grit',
      meta: 'Communication & adaptability',
      cta: 'Read full story',
    },
    {
      num: '05',
      to: '/certifications',
      title: 'Certifications',
      subtitle: 'TESDA Java NC III competency training & supervised industry learning',
      meta: '361+ accredited training hours',
      cta: 'View certifications',
    },
    {
      num: '06',
      to: '/skills-resume',
      title: 'Skills & Resume',
      subtitle: 'Technical, creative & professional capabilities plus downloadable CV',
      meta: 'Digital CV & PDF download',
      cta: 'Open digital CV',
    },
    {
      num: '07',
      to: '/about',
      title: 'About Me',
      subtitle: 'Background, work attitude, communication style & willingness to learn',
      meta: 'Antipolo City, Philippines',
      cta: 'Get to know me',
      spanFull: true,
    },
  ],

  about: {
    heading: 'Dependable craft,',
    headingAccent: 'ready to adapt.',
    paragraphs: [
      'I am Prince Albert Cinco Peñaflor, a Front-End Web Developer and creative professional based in Antipolo City, Philippines, with 3+ years of programming experience building clean, responsive, and user-friendly websites alongside practical experience in back-end integration and releasing mobile apps to the Google Play Store and Apple App Store.',
      'Beyond coding, I bring hands-on creative capabilities in video editing and social media content management, as well as grounded real-world experience working directly with customers and communities—from organizing kiddie pool playground events and hosting live selling sessions to daily passenger service as a tricycle driver.',
      'Every role I have taken taught me the same core habits: communicate clearly, stay calm under pressure, treat people with respect, and take full ownership of the outcome. Whether I am joining an engineering team, supporting creative campaigns, or stepping into a new operational environment, I learn quickly and show up ready to contribute.',
    ],
    values: [
      {
        title: 'Clear Communication',
        description:
          'Comfortable explaining technical ideas in plain language, coordinating with teammates, and speaking directly with clients and customers.',
      },
      {
        title: 'Willingness to Learn',
        description:
          'Continuously picking up new tools, modern AI-assisted workflows (including Antigravity, Claude Code, and ChatGPT), and team standards without ego.',
      },
      {
        title: 'Adaptable Across Environments',
        description:
          'Proven ability to work effectively behind a screen, on camera, at live events, or on the ground with diverse people.',
      },
      {
        title: 'Ownership & Reliability',
        description:
          'Focused on clean details, testing across devices, meeting timelines, and following through from start to finish.',
      },
    ],
    quickFacts: [
      { label: 'Location', value: 'Antipolo City, Philippines' },
      { label: 'Identity', value: 'Front-End Web Developer · Creative Professional' },
      { label: 'Experience', value: '3+ years programming · Creative & customer-facing roles' },
      { label: 'Web & App Delivery', value: 'Responsive websites, back-end basics, Play Store & App Store releases' },
      { label: 'Creative Work', value: 'Video editing, social media content & basic graphic design' },
      { label: 'Languages', value: 'English, Filipino' },
    ],
    portraitAlt: 'Portrait of Prince Peñaflor, Front-End Web Developer and Creative Professional',
    portraitCaption: 'Antipolo City, PH — Digital Profile',
  },

  navLinks: [
    { id: 'home', num: '01', label: 'Home', to: '/', icon: 'home' },
    { id: 'about', num: '02', label: 'About Me', to: '/about', icon: 'user' },
    { id: 'web-development', num: '03', label: 'Web Dev', to: '/web-development', icon: 'code' },
    { id: 'video-editing', num: '04', label: 'Video Editing', to: '/video-editing', icon: 'video' },
    { id: 'social-media', num: '05', label: 'Social Media', to: '/social-media', icon: 'share' },
    { id: 'other-experience', num: '06', label: 'Other Work', to: '/other-experience', icon: 'briefcase' },
    { id: 'certifications', num: '07', label: 'Certifications', to: '/certifications', icon: 'award' },
    { id: 'skills-resume', num: '08', label: 'Skills & CV', to: '/skills-resume', icon: 'file' },
    { id: 'contact', num: '09', label: 'Contact', to: '/contact', icon: 'mail' },
  ],
}

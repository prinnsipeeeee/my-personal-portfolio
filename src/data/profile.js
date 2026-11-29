/**
 * Profile & Navigation Data
 *
 * Paano i-edit:
 * - Ang `socials`, `email`, at `availability` ay kinukuha mula sa `contact.js` para iisa lang ang source of truth.
 * - Ang blangkong field (`''` o `[]`) ay awtomatikong itatago sa UI.
 */

import { contactData } from './contact'

export const profileData = {
  name: 'Prince Peñaflor',
  firstName: 'Prince',
  lastName: 'Peñaflor',
  initials: 'PP',
  title: 'Front-End Web Developer',
  tagline:
    'Building fast, responsive React websites and web apps with clean UI, accessibility, and modern AI-assisted workflows.',
  taglinePrefix: 'Building fast, responsive',
  taglineAccent: 'React web apps',
  taglineSuffix: 'with clean UI, strong accessibility, and production polish.',
  currently:
    'Open to Front-End Web Developer roles · 3+ yrs coding · React, UI systems & Antigravity AI workflow',
  cvPath: '/Prince_Albert_Cinco_Peñaflor_CV.pdf',
  location: contactData.location,
  timezone: contactData.timezone,
  timezoneLabel: contactData.timezoneLabel,
  availability: contactData.availability,
  email: contactData.email,
  socials: contactData.socials,

  about: {
    heading: 'Front-end focused,',
    headingAccent: 'built to ship.',
    paragraphs: [
      'I am a Front-End Web Developer with 3+ years of hands-on programming experience turning product requirements and Figma designs into fast, responsive React websites and web applications. My primary focus is clean UI architecture, accessible keyboard and mobile interactions, and strong SEO and performance fundamentals.',
      'While front-end development is my core strength, I bring practical end-to-end delivery experience across back-end systems (Node.js, PHP, MySQL, Supabase, Firebase) and releasing production mobile applications to both the Google Play Store and Apple App Store.',
      'To deliver reliably and move faster with modern engineering teams, I pair clean hand-crafted architecture with AI coding agents—working most efficiently in Antigravity alongside ChatGPT and Claude Code for implementation, refactoring, and automated testing.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Antipolo City, Philippines' },
      { label: 'Experience', value: '3+ years programming & shipping production UI' },
      { label: 'Primary focus', value: 'Front-End Web Development (React, Tailwind, UI/UX)' },
      { label: 'Broader delivery', value: 'Back-end APIs · Google Play Store & App Store releases' },
      { label: 'AI workflow', value: 'Antigravity (Primary), ChatGPT, Claude Code' },
      { label: 'Languages', value: 'English, Filipino' },
    ],
    portraitAlt: 'Portrait of Prince Peñaflor, Front-End Web Developer',
    portraitCaption: 'Antipolo City, PH — Front-End Dev',
  },

  navLinks: [
    { id: 'home', num: '01', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', num: '02', label: 'About', href: '#about', icon: 'user' },
    { id: 'stack', num: '03', label: 'Stack', href: '#stack', icon: 'layers' },
    { id: 'work', num: '04', label: 'Work', href: '#work', icon: 'briefcase' },
    { id: 'experience', num: '05', label: 'Experience', href: '#experience', icon: 'clock' },
    { id: 'github', num: '06', label: 'GitHub', href: '#github', icon: 'git-branch' },
    { id: 'contact', num: '07', label: 'Contact', href: '#contact', icon: 'mail' },
  ],
}

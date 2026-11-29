/**
 * Comprehensive Skills & Capabilities Data
 *
 * Organized into 3 core employer-focused pillars:
 * 1. Technical Skills
 * 2. Creative Skills
 * 3. Professional Skills
 * Plus verified tools & platforms actually used in projects and daily workflow.
 */

import {
  siHtml5,
  siCss,
  siJavascript,
  siReact,
  siVuedotjs,
  siTailwindcss,
  siPhp,
  siMysql,
  siFirebase,
  siSupabase,
  siOpenjdk,
  siPython,
  siNodedotjs,
  siGit,
  siGithub,
  siVite,
  siFigma,
  siVercel,
  siHostinger,
  siGoogleplay,
  siAppstore,
  siClaude,
} from 'simple-icons'

export const skillsData = {
  pillars: [
    {
      id: 'technical',
      num: '01',
      label: 'Technical Skills',
      description:
        'Core web development fundamentals focused on clean layouts, responsive interfaces, reliable maintenance, and practical testing.',
      items: [
        {
          name: 'Front-End Web Development',
          detail: 'Converting designs and requirements into clean, functional, user-friendly websites and interfaces.',
        },
        {
          name: 'Responsive Web Design',
          detail: 'Mobile-first layouts that stay legible, balanced, and easy to use across desktop, tablet, and phone screens.',
        },
        {
          name: 'Website Maintenance',
          detail: 'Updating live content, fixing layout issues, managing hosting setups, and keeping production sites running smoothly.',
        },
        {
          name: 'Basic Software Testing and Debugging',
          detail: 'Manual functional checks, cross-browser verification, inspecting console/network errors, and resolving UI bugs.',
        },
      ],
    },
    {
      id: 'creative',
      num: '02',
      label: 'Creative Skills',
      description:
        'Hands-on digital media skills for visual storytelling, short-form and long-form edits, and consistent online presence.',
      items: [
        {
          name: 'Video Editing',
          detail: 'Editing vertical 9:16 church Reels—service highlights, worship clips, clean captions, audio balance, and social-ready exports.',
        },
        {
          name: 'Social Media Content Creation',
          detail: 'Planning posts, writing clear captions, creating engaging visuals, and keeping pages active and responsive.',
        },
        {
          name: 'Basic Graphic Design',
          detail: 'Laying out clean promotional graphics, thumbnails, banners, and consistent visual templates.',
        },
      ],
    },
    {
      id: 'professional',
      num: '03',
      label: 'Professional Skills',
      description:
        'Work habits and interpersonal strengths built through client projects, team collaboration, and customer-facing roles.',
      items: [
        {
          name: 'Communication Skills',
          detail: 'Clear written and verbal communication with teammates, clients, audiences, and everyday customers.',
        },
        {
          name: 'Customer Service',
          detail: 'Patience, active listening, answering inquiries promptly, and ensuring people have a smooth experience.',
        },
        {
          name: 'Teamwork and Collaboration',
          detail: 'Coordinating smoothly with developers, coordinators, and stakeholders to deliver shared goals.',
        },
        {
          name: 'Time Management',
          detail: 'Balancing multiple responsibilities, prioritizing tasks, and respecting deadlines and schedules.',
        },
        {
          name: 'Problem-Solving',
          detail: 'Staying calm when unexpected issues arise—whether debugging code or handling real-world logistics.',
        },
        {
          name: 'Willingness to Learn',
          detail: 'Open to feedback, proactive in picking up new tools and workflows, and eager to grow in every role.',
        },
        {
          name: 'Adaptability',
          detail: 'Adjusting quickly to shifting priorities, new tools, and unfamiliar challenges without losing momentum.',
        },
        {
          name: 'Ability to Work in Different Environments',
          detail: 'Proven reliability across remote/office setups, live online broadcasts, community events, and fieldwork.',
        },
      ],
    },
  ],

  // Supporting technical tools & platforms actually used in Prince's projects and workflow
  groups: [
    {
      id: 'core',
      label: 'Web Technologies',
      emphasis: 'primary',
      description: 'Languages, styling systems, and front-end libraries used across shipped websites.',
      skills: [
        { name: 'HTML5 & Semantic SEO', icon: siHtml5, note: 'Accessible document structure, metadata, and clean markup' },
        { name: 'CSS3 & SCSS', icon: siCss, note: 'Flexbox, CSS Grid, fluid spacing, and responsive styling' },
        { name: 'JavaScript', icon: siJavascript, note: 'Interactive UI behavior, DOM handling, and async client flows' },
        { name: 'Tailwind CSS', icon: siTailwindcss, note: 'Consistent design tokens, themes, and rapid responsive UI' },
        { name: 'React', icon: siReact, note: 'Component-driven interfaces, state management, and web apps' },
        { name: 'Vue.js', icon: siVuedotjs, note: 'Composition API experience on client front-end projects' },
      ],
    },
    {
      id: 'tooling',
      label: 'Tools, Deployment & AI Workflow',
      emphasis: 'standard',
      description: 'Everyday workflow tools, hosting platforms, mobile store releases, and AI coding assistants.',
      skills: [
        { name: 'Git & GitHub', icon: siGithub, note: 'Version control, clean commits, and collaborative repositories' },
        { name: 'Vite & VS Code', icon: siVite, note: 'Fast local development, bundling, and daily debugging environment' },
        { name: 'Figma', icon: siFigma, note: 'Reading layouts and converting designs accurately into code' },
        { name: 'Vercel & Hostinger', icon: siVercel, note: 'Live web hosting, domain setup, and ongoing site updates' },
        { name: 'Google Play Store', icon: siGoogleplay, note: 'Experience preparing and releasing Android builds on Play Console' },
        { name: 'Apple App Store', icon: siAppstore, note: 'Experience packaging and submitting iOS releases via App Store Connect' },
        { name: 'Antigravity', icon: null, badge: 'Primary AI', note: 'Most efficient AI agent workflow for rapid builds, refactors & QA' },
        { name: 'Claude Code & ChatGPT', icon: siClaude, note: 'AI assistants used for debugging, documentation, and ideation' },
      ],
    },
    {
      id: 'also-work-with',
      label: 'Back-End & Databases',
      emphasis: 'secondary',
      description: 'Supporting server-side and database experience from web systems and TESDA training.',
      skills: [
        { name: 'PHP & MySQL', icon: siPhp, note: 'Server-side forms, booking calendars, and relational database queries' },
        { name: 'Supabase & Firebase', icon: siSupabase, note: 'Authentication, cloud databases, and rapid web/app backends' },
        { name: 'Node.js', icon: siNodedotjs, note: 'JavaScript runtime, API integration, and build tooling' },
        { name: 'Java', icon: siOpenjdk, note: 'Java 21, JavaFX desktop apps, and Programming (Java) NC III' },
        { name: 'Python', icon: siPython, note: 'Scripting and general programming fundamentals' },
        { name: 'Git CLI & Manual QA', icon: siGit, note: 'Functional testing, bug tracking, and cross-device verification' },
      ],
    },
  ],
}

/**
 * Skills Data
 *
 * Paano i-edit:
 * - Magdagdag o magbawas ng group sa `groups` (Core, AI Workflow, Tooling, Back-End & Systems, Currently learning).
 * - Bawat skill ay may `name`, `icon` (export mula sa `simple-icons` o `null` para sa initials fallback), opsyonal na `badge`, at `note`.
 */

import {
  siHtml5,
  siCss,
  siJavascript,
  siReact,
  siVuedotjs,
  siTailwindcss,
  siSass,
  siFramer,
  siNodedotjs,
  siExpress,
  siPhp,
  siPython,
  siOpenjdk,
  siMysql,
  siFirebase,
  siSupabase,
  siGit,
  siGithub,
  siGithubpages,
  siVite,
  siFigma,
  siVercel,
  siHostinger,
  siGoogleplay,
  siAppstore,
  siClaude,
  siTypescript,
} from 'simple-icons'

export const skillsData = {
  groups: [
    {
      id: 'core',
      label: 'Core Front-End',
      emphasis: 'primary',
      description:
        'My daily front-end stack for building responsive React interfaces, landing pages, and maintainable UI systems.',
      skills: [
        { name: 'React', icon: siReact, note: 'Component architecture, custom hooks, and stateful web UIs' },
        { name: 'JavaScript (ES6+)', icon: siJavascript, note: 'Async flows, DOM APIs, and clean modular logic' },
        { name: 'Tailwind CSS', icon: siTailwindcss, note: 'Design tokens, dark/light theming, and responsive grids' },
        { name: 'HTML5 & SEO', icon: siHtml5, note: 'Semantic markup, Open Graph metadata, and WCAG accessibility' },
        { name: 'CSS3 & SCSS', icon: siCss, note: 'Modern Flexbox, CSS Grid, fluid typography, and animations' },
        { name: 'Motion (Framer Motion)', icon: siFramer, note: 'Smooth micro-interactions with reduced-motion support' },
      ],
    },
    {
      id: 'ai-workflow',
      label: 'AI Agents & Workflow',
      emphasis: 'standard',
      description:
        'AI-assisted engineering tools I use to accelerate UI development, refactoring, debugging, and test coverage.',
      skills: [
        {
          name: 'Antigravity',
          icon: null,
          badge: 'Primary',
          note: 'Most efficient agentic workflow for end-to-end builds, UI polish, and automated verification',
        },
        {
          name: 'Claude Code',
          icon: siClaude,
          note: 'Codebase reasoning, multi-file refactors, and architecture review',
        },
        {
          name: 'ChatGPT',
          icon: null,
          note: 'Rapid problem-solving, edge-case research, and technical documentation',
        },
      ],
    },
    {
      id: 'tooling',
      label: 'Tooling & Release',
      emphasis: 'standard',
      description:
        'Build pipelines, version control, web hosting, and mobile app store deployment experience.',
      skills: [
        { name: 'Vite', icon: siVite, note: 'Fast dev server, asset optimization, and production bundling' },
        { name: 'Git & GitHub', icon: siGithub, note: 'Branching hygiene, clean commits, and collaborative workflows' },
        { name: 'Google Play Store', icon: siGoogleplay, note: 'Android build signing, Play Console listings, and production releases' },
        { name: 'Apple App Store', icon: siAppstore, note: 'iOS submission workflow, TestFlight, and App Store Connect releases' },
        { name: 'Vercel', icon: siVercel, note: 'Zero-config CI/CD production hosting for React front-end apps' },
        { name: 'Figma', icon: siFigma, note: 'Translating design systems and mockups into pixel-accurate UI' },
        { name: 'VS Code', icon: null, note: 'Primary IDE, debugging, and extension workflow' },
        { name: 'GitHub Pages & Hostinger', icon: siHostinger, note: 'Static deployments, custom domains, and client site maintenance' },
      ],
    },
    {
      id: 'also-work-with',
      label: 'Back-End, Systems & QA',
      emphasis: 'secondary',
      description:
        'Supporting full-stack, database, and quality assurance experience that helps me collaborate smoothly across teams.',
      skills: [
        { name: 'Vue.js', icon: siVuedotjs, note: 'Composition API experience on production client projects' },
        { name: 'Node.js & Express', icon: siNodedotjs, note: 'REST API endpoints, server integration, and tooling scripts' },
        { name: 'Supabase', icon: siSupabase, note: 'PostgreSQL schemas, authentication, and real-time APIs' },
        { name: 'MySQL', icon: siMysql, note: 'Relational data modeling, queries, and JDBC/PHP integration' },
        { name: 'Firebase', icon: siFirebase, note: 'Cloud Firestore, auth, and rapid web/mobile backends' },
        { name: 'PHP', icon: siPhp, note: 'Server-side booking and CRUD systems with MySQL' },
        { name: 'Java', icon: siOpenjdk, note: 'Java 21, JavaFX desktop systems, and TESDA NC III competency' },
        { name: 'Python', icon: siPython, note: 'Scripting and general problem-solving fundamentals' },
        { name: 'Manual Testing & QA', icon: null, note: 'Functional test cases, cross-browser checks, and bug reporting' },
      ],
    },
    {
      id: 'learning',
      label: 'Currently deepening',
      emphasis: 'compact',
      description: 'Skills I am actively strengthening for senior-grade front-end engineering.',
      skills: [
        { name: 'TypeScript', icon: siTypescript, note: 'Strict static typing for scalable React applications' },
        { name: 'Automated UI Testing', icon: null, note: 'Playwright end-to-end, unit (Vitest), and axe-core accessibility audits' },
        { name: 'Web Performance', icon: null, note: 'Core Web Vitals (LCP, CLS, INP), code splitting, and bundle tuning' },
      ],
    },
  ],
}

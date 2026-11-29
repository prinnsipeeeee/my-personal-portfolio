# Prince Peñaflor — Personal Portfolio & Digital CV

**Front-End Web Developer | Creative Professional | Versatile and Adaptable**

A comprehensive, multi-page personal portfolio and digital CV built with clean editorial monochrome design, fast routing, dark/light theme support, accessibility compliance, and dedicated pages for technical, creative, and real-world professional experiences.

> **Backup Note:** The previous Vue 3 version is preserved under the `vue-v1` git tag.

## Multi-Page Structure

| Route | Page | Content |
| --- | --- | --- |
| `/` | **Home** | Professional identity, quick highlights, capability directory & featured live sites |
| `/about` | **About Me** | Personal background, communication style, work attitude, adaptability & quick facts |
| `/web-development` | **Web Development** | 9 live client websites & web systems (split cards + slideshow modal) + GitHub Activity heatmap |
| `/video-editing` | **Video Editing** | Playable video gallery supporting local `.mp4`/`.webm` (`preload="metadata"`) & click-to-load YouTube/Drive embeds |
| `/social-media` | **Social Media Management** | Content creation & page management showcase with interactive screenshot lightbox |
| `/other-experience` | **Other Work Experiences** | Authentic non-IT roles (Kiddie Pool Playground Organizer, Live Seller, Tricycle Driver) & transferable skills |
| `/skills-resume` | **Skills & Resume** | Technical, Creative & Professional skill pillars, tools, CV timeline, certifications & PDF CV download |
| `/contact` | **Contact** | Multi-role inquiry `mailto:` templates, copyable email, social links & Manila timezone |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Running Tests

```bash
# Run all unit tests (Vitest) + E2E & axe accessibility tests (Playwright)
npm test

# Unit tests only
npm run test:unit

# E2E tests only (Desktop Chrome, Tablet, Mobile)
npm run test:e2e
```

## Paano palitan o magdagdag ng content

Mag-search ng `EDIT ME` sa project para makita ang mga ready-to-fill slots:

| File | Ano ang pwedeng i-update |
| --- | --- |
| `src/config.js` | `siteUrl` (final domain), SEO title/description, favicon & Open Graph image |
| `src/data/profile.js` | Bio, quick facts, work values, CV PDF path (`public/`), at navigation links |
| `src/data/projects.js` | Web Development projects, screenshots (`public/`), descriptions, Live & Repo URLs |
| `src/data/videoEditing.js` | Actual `.mp4` videos (`public/videos/`) o YouTube / Vimeo / Google Drive links |
| `src/data/socialMedia.js` | Actual social media screenshots (`public/social/`), platforms & responsibilities |
| `src/data/otherExperience.js` | Dates, descriptions, at takeaways para sa Kiddie Pool Organizer, Live Seller & Tricycle Driver |
| `src/data/skills.js` | Technical, Creative & Professional capabilities + tools |
| `src/data/experience.js` | Web dev work history, education, at certifications |
| `src/data/contact.js` | Email, availability, social links (kasama ang Facebook URL slot), at inquiry templates |

## License

Personal portfolio project. All rights reserved.

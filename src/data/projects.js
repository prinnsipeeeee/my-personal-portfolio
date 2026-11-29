/**
 * Work / Projects Data
 *
 * Paano i-edit:
 * - `type`: gamitin ang `'landing'` para sa landing pages o `'system'` para sa web systems.
 * - `images`: array ng screenshots mula sa `public/` (awtomatikong unang image ang cover preview sa card).
 * - Kung blangko ang `images` (`[]`), `live`, o `repo` (`''`), awtomatiko itong itatago nang hindi nasisira ang layout.
 * - Panatilihing nauuna ang `'landing'` projects para malinaw ang front-end focus.
 */

const rozanaImages = [
  '/rozana-1.png',
  '/rozana-2.png',
  '/rozana-3.png',
  '/rozana-4.png',
  '/rozana-5.png',
  '/rozana-6.png',
  '/rozana-7.png',
  '/rozana-8.png',
  '/rozana-9.png',
  '/rozana-10.png',
  '/rozana-11.png',
]

const yaramayImages = [
  '/yaramay-1.png',
  '/yaramay-2.png',
  '/yaramay-3.png',
  '/yaramay-4.png',
  '/yaramay-5.png',
  '/yaramay-6.png',
  '/yaramay-7.png',
  '/yaramay-8.png',
  '/yaramay-9.png',
]

const sibsImages = [
  '/sibs-1.png',
  '/sibs-2.png',
  '/sibs-3.png',
  '/sibs-4.png',
  '/sibs-5.png',
  '/sibs-6.png',
  '/sibs-7.png',
]

const gounaImages = [
  '/g-1.png',
  '/g-2.png',
  '/g-3.png',
  '/g-4.png',
  '/g-5.png',
  '/g-6.png',
  '/g-7.png',
  '/g-8.png',
  '/g-9.png',
  '/g-10.png',
  '/g-11.png',
  '/g-12.png',
  '/g-13.png',
  '/g-14.png',
  '/g-15.png',
]

const barakaImages = [
  '/baraka-1.png',
  '/baraka-2.png',
  '/baraka-3.png',
  '/baraka-4.png',
  '/baraka-6.png',
  '/baraka-7.png',
  '/baraka-8.png',
]

const smImages = [
  '/sm-1.png',
  '/sm-2.png',
  '/sm-3.png',
  '/sm-4.png',
  '/sm-5.png',
  '/sm-6.png',
  '/sm-7.png',
  '/sm-8.png',
]

const personalImages = [
  '/personal-1.png',
  '/personal-2.png',
  '/personal-3.png',
  '/personal-4.png',
]

const arkilaImages = [
  '/a-1.png',
  '/a-2.png',
  '/a-3.png',
  '/a-4.png',
  '/a-5.png',
  '/a-6.png',
  '/a-7.png',
  '/a-8.png',
  '/a-9.png',
  '/a-10.png',
]

const agosImages = ['/agos-1.png']

/**
 * Normalizes an external project URL (live site or repo).
 * - Trims whitespace
 * - Auto-prepends `https://` if the user enters a bare domain like `rozanatravels.com`
 * - Rejects empty or unsafe protocols (e.g. `javascript:`)
 */
export function normalizeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^\/\//.test(trimmed)) return `https:${trimmed}`
  return `https://${trimmed.replace(/^\/+/, '')}`
}

/**
 * Returns a clean display hostname/path for preview UI (e.g. `rozanatravels.com`).
 */
export function formatDisplayUrl(rawUrl) {
  const normalized = normalizeExternalUrl(rawUrl)
  if (!normalized) return ''
  try {
    const parsed = new URL(normalized)
    const cleanPath = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '')
    return `${parsed.host}${cleanPath}`
  } catch {
    return normalized.replace(/^https?:\/\//i, '')
  }
}

/**
 * Normalizes a local public image path so relative filenames (e.g. `'sibs-1.png'`)
 * always resolve from root (`'/sibs-1.png'`) while leaving http/data URLs untouched.
 */
function normalizeImageSrc(rawSrc) {
  if (typeof rawSrc !== 'string') return ''
  const trimmed = rawSrc.trim()
  if (!trimmed) return ''
  if (/^(https?:|data:|\/)/i.test(trimmed)) return trimmed
  return `/${trimmed}`
}

/**
 * Normalizes a project's `images` array (or single `image` string) into
 * an array of `{ src, alt }` objects, filtering out blank entries.
 */
export function getProjectImages(project) {
  if (!project) return []

  const rawList =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : project.image
        ? [project.image]
        : []

  const seen = new Set()
  const normalized = []

  rawList.forEach((entry, idx) => {
    const rawSrc = typeof entry === 'string' ? entry : entry?.src
    const src = normalizeImageSrc(rawSrc)
    if (!src || seen.has(src)) return
    seen.add(src)
    normalized.push({
      src,
      alt:
        (typeof entry === 'object' && entry?.alt) ||
        `${project.title || 'Project'} preview ${idx + 1}`,
    })
  })

  return normalized
}

export const projectsData = [
  // LANDING PAGES
  {
    id: 'project-landing-01',
    title: 'Rozana Travel Agency',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Bilingual (English/Arabic) travel and visa consultancy website for a Riyadh-based agency, featuring an interactive Quick Travel Finder console (Visas, Tours, Flights), filterable luxury tour packages with SAR pricing, certified embassy translation quoting, and 24/7 WhatsApp consultation flows.',
    images: rozanaImages,
    live: 'https://rozanatravels.com/',
    repo: 'https://github.com/prinnsipeeeee/rozana-tours-travel-website',
    featured: true,
  },
  {
    id: 'project-landing-02',
    title: 'Yaramay IT Services',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Corporate agency website for Cainta, Rizal-based Yaramay IT Services serving global and Middle East clients. Highlights web design, system development, networking, fiber optics, data center, and CCTV solutions alongside team profiles, service tiers, and inquiry funnels.',
    images: yaramayImages,
    live: 'https://yaramay.online/',
    repo: 'https://github.com/prinnsipeeeee/yaramay-website-2026',
    featured: true,
  },
  {
    id: 'project-landing-03',
    title: 'The Ramayan Sibs',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Editorial booking and showcase website for an Antipolo-based acoustic sibling ensemble specializing in wedding liturgies, traditional Filipino Harana serenades, and corporate events. Features curated service tiers, transparent PHP package pricing, client testimonials, and date reservation inquiries.',
    images: sibsImages,
    live: 'https://the-ramayan-sibs.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/The-Ramayan-Sibs',
    featured: false,
  },
  {
    id: 'project-landing-04',
    title: 'Gouna Engineering Services',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Industrial engineering and contracting website for Gouna Company Limited in Saudi Arabia, covering piping, fitting, insulation, high-voltage installations, and civil works. Showcases enterprise client partnerships (Saudi Aramco, SABIC, SEC), group affiliations, careers, and quote requests.',
    images: gounaImages,
    live: 'https://gouna-website.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/gouna-website',
    featured: false,
  },
  {
    id: 'project-landing-05',
    title: 'Baraka Homecare Services',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Home healthcare and licensed nursing platform for families across Riyadh, Saudi Arabia covering elderly care, newborn specialists, and post-operative rehabilitation. Includes bilingual Arabic/English brand cues, care-standard comparisons, and one-click WhatsApp booking templates.',
    images: barakaImages,
    live: 'https://baraka-homecare-services.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/baraka-homecare-services',
    featured: false,
  },
  {
    id: 'project-landing-06',
    title: 'Smart Mappia',
    type: 'landing',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Lucide Icons'],
    description:
      'Dark-themed multi-service super-app landing page built for Riyadh food delivery, e-commerce shopping, and airport Pick & Drop transfers. Features an interactive Airport Fare Estimator Simulator by terminal and district, role-based workflow guides (Customers, Riders, Restaurants), and app download CTAs.',
    images: smImages,
    live: 'https://smartmappia-web.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/smartmappia-web',
    featured: false,
  },

  // WEB SYSTEMS
  {
    id: 'project-system-01',
    title: 'MoneyMap — Personal Expenses Tracker',
    type: 'system',
    role: 'Front-End Developer',
    year: '2026',
    stack: ['React', 'Tailwind CSS', 'Lucide Icons', 'SweetAlert2', 'PWA'],
    description:
      'Offline-ready PWA personal finance and budget ledger built for tracking Philippine Peso (₱) balances, expected income, and pending bills. Supports categorized bill/income logging, due dates, one-click paid toggles, ledger filters (All, Bills, Income, Pending, Paid), and instant SweetAlert validation.',
    images: personalImages,
    live: 'https://personal-expense-tracker-budget-man.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/Personal-Expense-Tracker-Budget-Manager',
    featured: false,
  },
  {
    id: 'project-system-02',
    title: 'Arkila Camera Rental',
    type: 'system',
    role: 'Full-Stack Developer',
    year: '2023',
    stack: ['PHP', 'MySQL', 'JavaScript', 'SCSS', 'HTML5', 'CSS3'],
    description:
      'Full-stack camera equipment rental and booking web system featuring DSLR and mirrorless gear packages, a live availability calendar with booked-slot tracking, rental terms & appointment scheduling, photography showcase & blog, and an admin management portal.',
    images: arkilaImages,
    live: 'https://arkilacamerarental.vercel.app/',
    repo: 'https://github.com/prinnsipeeeee/ArkilaCameraRental-Website',
    featured: false,
  },
  {
    id: 'project-system-03',
    title: 'AgosBank Digital E-Wallet & Banking System',
    type: 'system',
    role: 'Software Engineer',
    year: '2026',
    stack: ['Java 21', 'JavaFX', 'MySQL', 'JDBC', 'ZXing QR', 'Maven', 'Web Demo'],
    description:
      'TESDA Java NC III digital e-wallet and banking application engineered with Java 21, JavaFX (Scene Builder), MySQL, and ZXing QR—paired with an interactive web sandbox replicating all 11 FXML screens including authentication, cash-in, recipient-validated transfers, personal QR codes, and downloadable PNG receipts.',
    images: agosImages,
    live: 'https://prinnsipeeeee.github.io/AgosBank-System-TesdaProject/',
    repo: 'https://github.com/prinnsipeeeee/AgosBank-System-TesdaProject',
    featured: false,
  },
]

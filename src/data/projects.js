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
  '/projects/rozana/rozana-1.png',
  '/projects/rozana/rozana-2.png',
  '/projects/rozana/rozana-3.png',
  '/projects/rozana/rozana-4.png',
  '/projects/rozana/rozana-5.png',
  '/projects/rozana/rozana-6.png',
  '/projects/rozana/rozana-7.png',
  '/projects/rozana/rozana-8.png',
  '/projects/rozana/rozana-9.png',
  '/projects/rozana/rozana-10.png',
  '/projects/rozana/rozana-11.png',
]

const yaramayImages = [
  '/projects/yaramay/yaramay-1.png',
  '/projects/yaramay/yaramay-2.png',
  '/projects/yaramay/yaramay-3.png',
  '/projects/yaramay/yaramay-4.png',
  '/projects/yaramay/yaramay-5.png',
  '/projects/yaramay/yaramay-6.png',
  '/projects/yaramay/yaramay-7.png',
  '/projects/yaramay/yaramay-8.png',
  '/projects/yaramay/yaramay-9.png',
]

const sibsImages = [
  '/projects/sibs/sibs-1.png',
  '/projects/sibs/sibs-2.png',
  '/projects/sibs/sibs-3.png',
  '/projects/sibs/sibs-4.png',
  '/projects/sibs/sibs-5.png',
  '/projects/sibs/sibs-6.png',
  '/projects/sibs/sibs-7.png',
]

const gounaImages = [
  '/projects/gouna/g-1.png',
  '/projects/gouna/g-2.png',
  '/projects/gouna/g-3.png',
  '/projects/gouna/g-4.png',
  '/projects/gouna/g-5.png',
  '/projects/gouna/g-6.png',
  '/projects/gouna/g-7.png',
  '/projects/gouna/g-8.png',
  '/projects/gouna/g-9.png',
  '/projects/gouna/g-10.png',
  '/projects/gouna/g-11.png',
  '/projects/gouna/g-12.png',
  '/projects/gouna/g-13.png',
  '/projects/gouna/g-14.png',
  '/projects/gouna/g-15.png',
]

const barakaImages = [
  '/projects/baraka/baraka-1.png',
  '/projects/baraka/baraka-2.png',
  '/projects/baraka/baraka-3.png',
  '/projects/baraka/baraka-4.png',
  '/projects/baraka/baraka-6.png',
  '/projects/baraka/baraka-7.png',
  '/projects/baraka/baraka-8.png',
]

const smImages = [
  '/projects/smart-mappia/sm-1.png',
  '/projects/smart-mappia/sm-2.png',
  '/projects/smart-mappia/sm-3.png',
  '/projects/smart-mappia/sm-4.png',
  '/projects/smart-mappia/sm-5.png',
  '/projects/smart-mappia/sm-6.png',
  '/projects/smart-mappia/sm-7.png',
  '/projects/smart-mappia/sm-8.png',
]

const personalImages = [
  '/projects/moneymap/personal-1.png',
  '/projects/moneymap/personal-2.png',
  '/projects/moneymap/personal-3.png',
  '/projects/moneymap/personal-4.png',
]

const arkilaImages = [
  '/projects/arkila/a-1.png',
  '/projects/arkila/a-2.png',
  '/projects/arkila/a-3.png',
  '/projects/arkila/a-4.png',
  '/projects/arkila/a-5.png',
  '/projects/arkila/a-6.png',
  '/projects/arkila/a-7.png',
  '/projects/arkila/a-8.png',
  '/projects/arkila/a-9.png',
  '/projects/arkila/a-10.png',
]

const agosImages = ['/projects/agosbank/agos-1.png']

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

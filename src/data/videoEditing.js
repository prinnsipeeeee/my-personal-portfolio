/**
 * Video Editing Portfolio Data (Church Reels — DCJCC & Youth Unlimited 24/7)
 *
 * All videos and poster thumbnails are web-optimized and organized in `public/videos/`.
 * Native HTML5 `<video preload="metadata">` keeps initial page loads fast and responsive.
 */

/**
 * Converts common YouTube, YouTube Shorts, Vimeo, or Google Drive links
 * into clean embeddable iframe URLs. Returns '' if blank or invalid.
 */
export function resolveEmbedUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''

  try {
    const url = new URL(trimmed)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()

    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0]
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : ''
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (url.pathname.startsWith('/embed/')) return trimmed
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/shorts/')[1]?.split('/')[0]
        return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : ''
      }
      const v = url.searchParams.get('v')
      return v ? `https://www.youtube-nocookie.com/embed/${v}?rel=0` : ''
    }

    if (host === 'vimeo.com') {
      const id = url.pathname.replace(/^\//, '').split('/')[0]
      return /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : ''
    }

    if (host === 'drive.google.com') {
      const match = url.pathname.match(/\/file\/d\/([^/]+)/)
      if (match?.[1]) return `https://drive.google.com/file/d/${match[1]}/preview`
    }

    if (url.protocol === 'https:') return trimmed
    return ''
  } catch {
    return ''
  }
}

export const videoEditingData = {
  intro:
    'Vertical 9:16 sermon and ministry Reels edited for Divine Covenant of Jesus Christ Church (DCJCC) and Youth Unlimited 24/7—crafted for Facebook Reels, Instagram, TikTok, and YouTube Shorts with branded framing, dynamic captions, and clear vocal audio.',
  capabilities: [
    'Vertical 9:16 framing & consistent church branding templates',
    'Sermon highlight selection, tight pacing & clean cuts',
    'Dynamic kinetic subtitles & bold topic headers',
    'Clear vocal balancing & web/social export optimization',
  ],
  samples: [
    {
      id: 'dcjcc-reel-01',
      title: 'Takot Ka Pa Ba Sa Persecution?',
      category: 'DCJCC Sermon Reel',
      duration: '2:17',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026',
      editingStyle: 'Branded 9:16 layout with kinetic highlighted Tagalog captions and focused speaker pacing',
      techniques: ['Kinetic Captions', 'Branded Layout', 'Sermon Cutting', 'Vocal Clarity'],
      description:
        'Vertical sermon clip edited for @DCJCCWorship exploring courage and faith amidst persecution, featuring word-highlighted subtitles and branded social footer.',
      videoSrc: '/videos/reels-1.mp4',
      embedUrl: '',
      poster: '/videos/reels-1-poster.jpg',
      isPlaceholder: false,
    },
    {
      id: 'dcjcc-reel-02',
      title: 'Nag-Repent Ka Na Ba Talaga?',
      category: 'DCJCC Sermon Reel',
      duration: '1:55',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026',
      editingStyle: 'Clean hook-title framing with steady message flow and crisp audio leveling',
      techniques: ['Hook Headline', '9:16 Framing', 'Audio Balancing', 'Social Export'],
      description:
        'Reflective vertical preaching clip for @DCJCCWorship centered on genuine repentance, formatted cleanly for mobile scrolling across Facebook, Instagram, and TikTok.',
      videoSrc: '/videos/reels-2.mp4',
      embedUrl: '',
      poster: '/videos/reels-2-poster.jpg',
      isPlaceholder: false,
    },
    {
      id: 'dcjcc-reel-03',
      title: 'Ano Ba Ang Dapat Mong Pahalagahan?',
      category: 'DCJCC Teaching Reel',
      duration: '1:35',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026',
      editingStyle: 'Concise pastoral highlight cut with consistent church header/footer graphics',
      techniques: ['Message Clipping', 'Consistent Branding', 'Noise & Vocal Cleanup', 'Pacing'],
      description:
        'Focused teaching excerpt for @DCJCCWorship highlighting spiritual priorities, edited into a digestible short-form Reel with clean visual hierarchy.',
      videoSrc: '/videos/reels-3.mp4',
      embedUrl: '',
      poster: '/videos/reels-3-poster.jpg',
      isPlaceholder: false,
    },
    {
      id: 'dcjcc-reel-04',
      title: 'Jesus Is The Light',
      category: 'Youth Unlimited 24/7',
      duration: '2:34',
      aspectRatio: '9/16',
      role: 'Youth Media Video Editor',
      year: '2026',
      editingStyle: 'Youth ministry themed vertical branding with vibrant header/footer and clean delivery',
      techniques: ['Youth Branding', 'Multi-Channel Footer', 'Speaker Framing', 'Audio Mixing'],
      description:
        'Vertical youth ministry message Reel edited for @DCJCCYouthUnlimited and @DCJCCWorship, styled with custom Youth Unlimited branding for social distribution.',
      videoSrc: '/videos/reels-4.mp4',
      embedUrl: '',
      poster: '/videos/reels-4-poster.jpg',
      isPlaceholder: false,
    },
  ],
}

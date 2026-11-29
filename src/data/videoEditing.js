/**
 * Video Editing Portfolio Data (Church Reels & Short-Form Vertical Edits)
 *
 * Paano maglagay ng sarili mong playable reels:
 * 1. OPTION A (Local MP4/WebM — pinakamabilis):
 *    - Ilagay ang `.mp4` reels mo sa `public/videos/` (hal. `public/videos/church-reel-01.mp4`).
 *    - Ilagay sa entry: `videoSrc: '/videos/church-reel-01.mp4'`, `isPlaceholder: false`.
 *
 * 2. OPTION B (YouTube Shorts, Vimeo, o Google Drive share link):
 *    - I-paste lang ang link sa `embedUrl` (awtomatikong kino-convert ng `resolveEmbedUrl()`).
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
    'Focused on editing vertical Reels for our church—crafting meaningful Sunday service highlights, worship moments, sermon clips, and ministry announcements optimized for Facebook Reels, Instagram, and TikTok.',
  capabilities: [
    'Church Reels & vertical 9:16 short-form editing',
    'Sermon clip pacing, clean cuts & smooth transitions',
    'Readable scripture, lyrics & message captions',
    'Clear vocal audio & background worship music balance',
  ],
  samples: [
    {
      id: 'church-reel-01',
      title: 'Sunday Service Highlight Reel', // EDIT ME: Palitan ng actual title ng church reel mo
      category: 'Church Reel · 9:16',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026', // EDIT ME
      editingStyle: 'Heartfelt storytelling pacing with smooth transitions and clean message captions',
      techniques: ['9:16 Vertical Framing', 'Sermon Clip Cutting', 'Clean Subtitles', 'Music Sync'],
      description:
        'Vertical recap Reel capturing key fellowship and Sunday service moments for church social media posting. Drop your `.mp4` or embed link in `videoEditing.js` to play live.', // EDIT ME
      videoSrc: '', // EDIT ME: hal. '/videos/church-reel-01.mp4'
      embedUrl: '', // EDIT ME: hal. YouTube Shorts o Google Drive link
      poster: '', // EDIT ME: opsyonal na thumbnail image
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
    {
      id: 'church-reel-02',
      title: 'Worship & Ministry Moment Reel', // EDIT ME
      category: 'Worship Reel · 9:16',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026', // EDIT ME
      editingStyle: 'Beat-matched worship cuts with atmospheric color balance and lyric overlays',
      techniques: ['Worship Audio Balance', 'Lyric / Verse Captions', 'Color Tone Adjustment', 'B-Roll Flow'],
      description:
        'Short-form vertical Reel highlighting worship and youth ministry moments built for clear mobile viewing and social engagement.', // EDIT ME
      videoSrc: '', // EDIT ME: hal. '/videos/church-reel-02.mp4'
      embedUrl: '', // EDIT ME
      poster: '',
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
    {
      id: 'church-reel-03',
      title: 'Church Event & Announcement Reel', // EDIT ME
      category: 'Event Promo · 9:16',
      aspectRatio: '9/16',
      role: 'Church Media Video Editor',
      year: '2026', // EDIT ME
      editingStyle: 'Clear, engaging announcement pacing with legible dates, details, and call-to-action',
      techniques: ['Hook Opening', 'Title Overlays', 'Audio Ducking', 'Social Export Optimization'],
      description:
        'Promotional vertical Reel created for upcoming church gatherings, youth fellowships, and community events posted on church pages.', // EDIT ME
      videoSrc: '', // EDIT ME: hal. '/videos/church-reel-03.mp4'
      embedUrl: '', // EDIT ME
      poster: '',
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
  ],
}

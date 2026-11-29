/**
 * Video Editing Portfolio Data
 *
 * Paano maglagay ng sarili mong playable videos:
 * 1. OPTION A (Local MP4/WebM — pinakamabilis at walang ads):
 *    - Ilagay ang compressed `.mp4` (H.264, ideal <= 15–25MB) sa `public/videos/` (hal. `public/videos/reel-01.mp4`).
 *    - Opsyonal: maglagay ng thumbnail image sa `public/videos/reel-01-poster.jpg` para mabilis ang load.
 *    - Ilagay sa entry: `videoSrc: '/videos/reel-01.mp4'`, `poster: '/videos/reel-01-poster.jpg'`, `isPlaceholder: false`.
 *
 * 2. OPTION B (YouTube, Vimeo, o Google Drive embed — hindi mabigat sa repo/hosting):
 *    - I-paste lang ang YouTube link (`https://youtu.be/...` o `https://www.youtube.com/watch?v=...`),
 *      YouTube Shorts link, Vimeo link, o Google Drive share link sa `embedUrl`.
 *    - Awtomatikong kino-convert ng `resolveEmbedUrl()` ang link at click-to-load ito para hindi bumagal ang page.
 *
 * PAALALA: Walang inimbentong kliyente rito — ang mga entry sa ibaba ay malinaw na ready-to-fill slots.
 * Palitan ang `// EDIT ME` fields at gawing `isPlaceholder: false` kapag nailagay mo na ang aktwal mong videos.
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

    // YouTube standard watch, shorts, or youtu.be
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

    // Vimeo
    if (host === 'vimeo.com') {
      const id = url.pathname.replace(/^\//, '').split('/')[0]
      return /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : ''
    }

    // Google Drive file share link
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
    'A dedicated showcase for my video editing work—covering pacing, clean cuts, subtitles, audio balancing, and platform-ready exports for both widescreen and vertical formats.',
  capabilities: [
    'Clean cuts, rhythm & narrative pacing',
    'Dynamic captions & readable subtitles',
    'Audio cleanup, background music & SFX balance',
    '16:9 widescreen & 9:16 vertical (Reels / TikTok / Shorts) exports',
  ],
  samples: [
    {
      id: 'video-sample-01',
      title: 'Promotional / Highlight Edit (Sample Slot)', // EDIT ME: Palitan ng actual project title mo
      category: 'Short-Form / Promo', // EDIT ME
      aspectRatio: '16/9', // '16/9' para sa landscape o '9/16' para sa Reels/TikTok
      role: 'Video Editor', // EDIT ME
      year: '2026', // EDIT ME
      editingStyle: 'Clean cuts, beat-synced pacing & crisp typography overlays', // EDIT ME
      techniques: ['Jump Cuts & Pacing', 'Color & Exposure Balancing', 'Audio Mixing', 'On-Screen Captions'], // EDIT ME
      description:
        'Ready-to-upload video showcase slot. Drop your `.mp4` file into `public/videos/` or paste a YouTube / Google Drive link in `src/data/videoEditing.js` to display your playable edit here.', // EDIT ME
      videoSrc: '', // EDIT ME: hal. '/videos/promo-edit.mp4'
      embedUrl: '', // EDIT ME: hal. 'https://youtu.be/VIDEO_ID' o Google Drive share link
      poster: '', // EDIT ME: opsyonal na thumbnail image path
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
    {
      id: 'video-sample-02',
      title: 'Vertical Social Reel / TikTok Edit (Sample Slot)', // EDIT ME
      category: 'Reels / TikTok', // EDIT ME
      aspectRatio: '9/16',
      role: 'Video Editor & Content Creator', // EDIT ME
      year: '2026', // EDIT ME
      editingStyle: 'Fast hook-first retention pacing with bold readable captions', // EDIT ME
      techniques: ['Hook Structuring', 'Kinetic Subtitles', 'B-Roll Layering', 'Sound Effects'], // EDIT ME
      description:
        'Ready-to-upload vertical video slot designed for Reels, TikTok, or YouTube Shorts samples. Supports native HTML5 playback with `preload="metadata"` so pages stay fast.', // EDIT ME
      videoSrc: '', // EDIT ME: hal. '/videos/vertical-reel.mp4'
      embedUrl: '', // EDIT ME: hal. 'https://youtube.com/shorts/VIDEO_ID'
      poster: '',
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
    {
      id: 'video-sample-03',
      title: 'Event / Story Montage Edit (Sample Slot)', // EDIT ME
      category: 'Event / Montage', // EDIT ME
      aspectRatio: '16/9',
      role: 'Video Editor', // EDIT ME
      year: '2026', // EDIT ME
      editingStyle: 'Smooth storytelling flow with ambient audio and subtle transitions', // EDIT ME
      techniques: ['Story Assembly', 'Smooth Transitions', 'Music Ducking', 'Export Optimization'], // EDIT ME
      description:
        'Ready-to-upload widescreen montage slot for event recaps, client showcases, or product demos. Add your real video asset in `src/data/videoEditing.js`.', // EDIT ME
      videoSrc: '', // EDIT ME
      embedUrl: '', // EDIT ME
      poster: '',
      isPlaceholder: true, // EDIT ME: Gawing `false` kapag nailagay na ang totoong video
    },
  ],
}

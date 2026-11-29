import { useState } from 'react'
import { Play, Film } from 'lucide-react'
import { resolveEmbedUrl } from '../data/videoEditing'

/**
 * Lightweight, responsive video player component supporting:
 * 1. Native HTML5 video files (`videoSrc`, e.g. `/videos/sample.mp4`) with `preload="metadata"`
 * 2. Click-to-load iframe embeds (`embedUrl`: YouTube, Shorts, Vimeo, Google Drive) so pages stay fast
 * 3. Clean monochrome placeholder stage when a sample slot has no uploaded video yet
 */
export default function VideoPlayer({ sample }) {
  const [embedActive, setEmbedActive] = useState(false)

  const videoSrc = typeof sample?.videoSrc === 'string' ? sample.videoSrc.trim() : ''
  const embedSrc = resolveEmbedUrl(sample?.embedUrl || '')
  const poster = typeof sample?.poster === 'string' ? sample.poster.trim() : ''
  const isVertical = sample?.aspectRatio === '9/16'

  const frameClass = isVertical
    ? 'mx-auto w-full max-w-[290px] aspect-[9/16]'
    : 'w-full aspect-video'

  // 1. Direct MP4 / WebM Native HTML5 Player (preload="metadata" keeps initial load lightweight)
  if (videoSrc) {
    return (
      <div className={`${frameClass} relative border border-line bg-black overflow-hidden`}>
        <video
          controls
          playsInline
          preload="metadata"
          poster={poster || undefined}
          aria-label={`${sample.title} video preview`}
          data-testid="video-native-player"
          className="block w-full h-full object-contain bg-black"
        >
          <source src={videoSrc} type={videoSrc.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
          Your browser does not support embedded video playback.
        </video>
      </div>
    )
  }

  // 2. Embedded External Video (Click-to-Load Facade for Fast Performance)
  if (embedSrc) {
    return (
      <div className={`${frameClass} relative border border-line bg-surface overflow-hidden`}>
        {embedActive ? (
          <iframe
            src={embedSrc}
            title={`${sample.title} video player`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            data-testid="video-embed-iframe"
            className="block w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEmbedActive(true)}
            aria-label={`Load and play ${sample.title}`}
            data-testid="video-embed-facade"
            className="group relative w-full h-full flex flex-col items-center justify-center gap-3 bg-surface text-ink hover:bg-canvas transition-colors duration-150 p-4 text-center"
          >
            {poster && (
              <img
                src={poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-45 transition-opacity"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center w-14 h-14 border border-line-strong bg-canvas text-ink group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-150">
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
            <span className="relative z-10 font-mono text-xs uppercase tracking-wider bg-canvas border border-line px-2.5 py-1 text-ink">
              Play video
            </span>
          </button>
        )}
      </div>
    )
  }

  // 3. Honest Monochrome Placeholder Slot (Ready for Upload)
  return (
    <div
      data-testid="video-placeholder-stage"
      className={`${frameClass} relative border border-dashed border-line-strong bg-surface bg-dot-grid flex flex-col items-center justify-center p-6 text-center gap-3`}
    >
      <span className="inline-flex items-center justify-center w-12 h-12 border border-line-strong bg-canvas text-muted">
        <Film className="w-5 h-5" aria-hidden="true" />
      </span>
      <div className="space-y-1 max-w-[240px]">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink">
          Video Sample Slot
        </p>
        <p className="font-mono text-[11px] text-subtle">
          {isVertical ? '9:16 Vertical (Reels / TikTok)' : '16:9 Widescreen Preview'}
        </p>
      </div>
      <p className="text-xs text-muted max-w-[260px] leading-relaxed">
        Add an <code className="font-mono text-[11px] text-ink">.mp4</code> file or YouTube / Drive link in{' '}
        <code className="font-mono text-[11px] text-ink">videoEditing.js</code> to enable playback here.
      </p>
    </div>
  )
}

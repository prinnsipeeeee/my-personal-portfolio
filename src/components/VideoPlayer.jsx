import { useState } from 'react'
import { Play, Film } from 'lucide-react'
import { resolveEmbedUrl } from '../data/videoEditing'

/**
 * Lightweight, responsive video player supporting:
 * 1. Native HTML5 video files (`videoSrc`, e.g. `/videos/church-reel-01.mp4`) with `preload="metadata"`
 * 2. Click-to-load iframe embeds (`embedUrl`: YouTube Shorts, YouTube, Vimeo, Google Drive)
 * 3. Clean monochrome placeholder stage when a Reel slot has no uploaded video yet
 */
export default function VideoPlayer({ sample }) {
  const [embedActive, setEmbedActive] = useState(false)

  const videoSrc = typeof sample?.videoSrc === 'string' ? sample.videoSrc.trim() : ''
  const embedSrc = resolveEmbedUrl(sample?.embedUrl || '')
  const poster = typeof sample?.poster === 'string' ? sample.poster.trim() : ''
  const isVertical = sample?.aspectRatio !== '16/9'

  const frameClass = isVertical
    ? 'mx-auto w-full max-w-[235px] aspect-[9/16]'
    : 'w-full aspect-video'

  // 1. Direct MP4 / WebM Native HTML5 Player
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

  // 2. Click-to-Load External Video Embed Facade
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
            <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 border border-line-strong bg-canvas text-ink group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-150">
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
            <span className="relative z-10 font-mono text-[11px] uppercase tracking-wider bg-canvas border border-line px-2.5 py-1 text-ink">
              Play reel
            </span>
          </button>
        )}
      </div>
    )
  }

  // 3. Clean Monochrome Placeholder Slot
  return (
    <div
      data-testid="video-placeholder-stage"
      className={`${frameClass} relative border border-dashed border-line-strong bg-surface bg-dot-grid flex flex-col items-center justify-center p-5 text-center gap-3`}
    >
      <span className="inline-flex items-center justify-center w-11 h-11 border border-line-strong bg-canvas text-muted">
        <Film className="w-5 h-5" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
          Church Reel Slot
        </p>
        <p className="font-mono text-[10px] text-subtle">
          {isVertical ? '9:16 Vertical Reel' : '16:9 Widescreen'}
        </p>
      </div>
      <p className="text-[11px] text-muted leading-relaxed">
        Add <code className="font-mono text-[10px] text-ink">.mp4</code> or embed URL in{' '}
        <code className="font-mono text-[10px] text-ink">videoEditing.js</code>.
      </p>
    </div>
  )
}

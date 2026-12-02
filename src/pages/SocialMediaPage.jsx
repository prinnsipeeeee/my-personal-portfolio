import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ImageIcon, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { socialMediaData } from '../data/socialMedia'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { DURATION, EASE } from '../lib/motion'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

function getSocialScreenshots(project) {
  const list = []
  if (typeof project?.screenshot === 'string' && project.screenshot.trim()) {
    list.push(project.screenshot.trim())
  }
  if (Array.isArray(project?.screenshots)) {
    for (const s of project.screenshots) {
      if (typeof s === 'string' && s.trim() && !list.includes(s.trim())) {
        list.push(s.trim())
      }
    }
  }
  return list
}

function ScreenshotLightbox({ item, shots, activeIndex, onChangeIndex, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  useFocusTrap(dialogRef, Boolean(item), onClose, triggerRef)

  const current = shots[activeIndex] || null

  return (
    <AnimatePresence>
      {item && current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/80 backdrop-blur-[2px]"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} screenshot viewer`}
            tabIndex={-1}
            data-testid="social-lightbox"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: EASE }}
            className="relative z-10 w-full max-w-5xl border border-line-strong bg-canvas text-ink p-4 sm:p-6 focus:outline-none"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {item.platform} · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(shots.length).padStart(2, '0')}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-ink truncate">
                  {item.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close screenshot viewer"
                data-testid="social-lightbox-close"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-line-strong text-muted hover:text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-4 bg-surface border border-line aspect-[16/9] max-h-[72vh] flex items-center justify-center overflow-hidden">
              <img
                src={current}
                alt={`${item.title} page screenshot ${activeIndex + 1}`}
                className="block w-full h-full object-contain"
              />
              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + shots.length) % shots.length)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center border border-line-strong bg-canvas text-ink hover:bg-invert-bg hover:text-invert-fg"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % shots.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center border border-line-strong bg-canvas text-ink hover:bg-invert-bg hover:text-invert-fg"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default function SocialMediaPage({ data = socialMediaData }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.socialMedia) || data

  const [lightboxState, setLightboxState] = useState({ item: null, shots: [], index: 0 })
  const triggerRef = useRef(null)

  const activities = Array.isArray(source?.coreActivities) ? source.coreActivities : []
  const projects = Array.isArray(source?.projects)
    ? source.projects.filter((p) => p && p.title)
    : []

  return (
    <Section
      id="social-media"
      label="social media management"
      heading="Consistent content,"
      headingAccent="clear connection."
      headingLevel="h1"
      description={source?.intro}
      className="border-b-0"
    >
      {/* Core Activities Strip */}
      {activities.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {activities.map((act, idx) => (
            <Reveal
              key={act.title}
              variant="scale"
              delay={idx * 0.16}
              className="border border-line bg-surface/40 p-4 space-y-1.5"
            >
              <span className="font-mono text-[10px] text-subtle tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-sm sm:text-base font-semibold text-ink">
                {act.title}
              </h2>
              <p className="text-xs text-muted leading-relaxed">{act.detail}</p>
            </Reveal>
          ))}
        </div>
      )}

      {/* Compact 3-Column Grid with Default Landscape (16:9) Page Screenshot */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        data-testid="social-projects-list"
      >
        {projects.map((project, idx) => {
          const shots = getSocialScreenshots(project)
          const coverShot = shots[0] || ''
          const responsibilities = Array.isArray(project.responsibilities)
            ? project.responsibilities.filter(Boolean)
            : []

          return (
            <Reveal
              key={project.id || project.title}
              variant="scale"
              delay={idx * 0.22}
            >
              <article
                data-testid="social-project-card"
                className="interactive-card group flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
              >
                {/* Top: Single Landscape (16:9) Page Screenshot */}
                <div className="border-b border-line bg-surface/40">
                  {coverShot ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget
                        setLightboxState({ item: project, shots, index: 0 })
                      }}
                      aria-label={`View ${project.title} landscape page screenshot`}
                      data-testid="social-screenshot-btn"
                      className="group relative block w-full aspect-[16/9] bg-surface overflow-hidden"
                    >
                      <img
                        src={coverShot}
                        alt={`${project.title} page preview`}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-line-strong bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink"
                      >
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>View</span>
                      </span>
                    </button>
                  ) : (
                    <div
                      data-testid="social-placeholder-frame"
                      className="aspect-[16/9] border-b border-dashed border-line bg-surface bg-dot-grid flex flex-col items-center justify-center p-5 text-center gap-2"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 border border-line-strong bg-canvas text-muted">
                        <ImageIcon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
                        Landscape Page Screenshot (16:9)
                      </p>
                      <p className="text-[11px] text-muted max-w-[230px] leading-snug">
                        Add image to <code className="font-mono text-[10px] text-ink">public/social/</code> &amp; update{' '}
                        <code className="font-mono text-[10px] text-ink">socialMedia.js</code>.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom: Compact Responsibilities & Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                      <span className="truncate">
                        {String(idx + 1).padStart(2, '0')}
                        {project.platform ? ` · ${project.platform}` : ''}
                      </span>
                      {project.isPlaceholder ? (
                        <span className="shrink-0 border border-line-strong bg-surface px-1.5 py-0.5 text-[9px] text-ink">
                          Ready
                        </span>
                      ) : (
                        project.period && <span className="shrink-0">{project.period}</span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                      {project.title}
                    </h2>

                    {project.role && (
                      <p className="font-mono text-[11px] text-muted">{project.role}</p>
                    )}

                    {project.description && (
                      <p className="text-xs sm:text-[13px] text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                        {project.description}
                      </p>
                    )}
                  </div>

                  {responsibilities.length > 0 && (
                    <ul className="pt-3 border-t border-line space-y-1.5 text-xs text-muted">
                      {responsibilities.map((item, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="font-mono text-subtle shrink-0" aria-hidden="true">
                            —
                          </span>
                          <span className="break-words [overflow-wrap:anywhere]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {/* Footer Navigation CTA */}
      <Reveal delay={0.1} className="mt-10 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          See the hands-on customer &amp; community roles that built my communication style.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/other-experience"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
          >
            <span>Other Work Experiences</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
          >
            <span>Get in Touch</span>
          </Link>
        </div>
      </Reveal>

      <ScreenshotLightbox
        item={lightboxState.item}
        shots={lightboxState.shots}
        activeIndex={lightboxState.index}
        onChangeIndex={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
        onClose={() => setLightboxState({ item: null, shots: [], index: 0 })}
        triggerRef={triggerRef}
      />
    </Section>
  )
}

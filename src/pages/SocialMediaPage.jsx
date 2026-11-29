import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { socialMediaData } from '../data/socialMedia'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { DURATION, EASE } from '../lib/motion'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

function ScreenshotLightbox({ item, activeIndex, onChangeIndex, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  useFocusTrap(dialogRef, Boolean(item), onClose, triggerRef)

  const shots = item?.screenshots || []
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
            className="relative z-10 w-full max-w-4xl border border-line-strong bg-canvas text-ink p-4 sm:p-6 focus:outline-none"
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

            <div className="relative mt-4 bg-surface border border-line aspect-[16/10] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={current}
                alt={`${item.title} screenshot ${activeIndex + 1}`}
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

  const [lightboxState, setLightboxState] = useState({ item: null, index: 0 })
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {activities.map((act, idx) => (
            <div key={act.title} className="border border-line bg-surface/40 p-5 space-y-2">
              <span className="font-mono text-[11px] text-subtle tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-base font-semibold text-ink">
                {act.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {act.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Campaign & Content Showcase Cards */}
      <div className="space-y-8" data-testid="social-projects-list">
        {projects.map((project, idx) => {
          const shots = Array.isArray(project.screenshots)
            ? project.screenshots.filter(Boolean)
            : []
          const responsibilities = Array.isArray(project.responsibilities)
            ? project.responsibilities.filter(Boolean)
            : []

          return (
            <Reveal key={project.id || project.title} delay={Math.min(idx * 0.04, 0.16)}>
              <article
                data-testid="social-project-card"
                className="grid grid-cols-1 lg:grid-cols-12 border border-line bg-canvas overflow-hidden"
              >
                {/* Left: Screenshot Gallery or Ready-for-Upload Placeholder */}
                <div className="lg:col-span-6 p-5 bg-surface/40 border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-center">
                  {shots.length > 0 ? (
                    <div
                      className={`grid gap-2.5 ${
                        shots.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {shots.slice(0, 4).map((src, sIdx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={(e) => {
                            triggerRef.current = e.currentTarget
                            setLightboxState({ item: project, index: sIdx })
                          }}
                          aria-label={`Inspect ${project.title} screenshot ${sIdx + 1}`}
                          data-testid="social-screenshot-btn"
                          className="group relative aspect-[16/10] border border-line bg-canvas overflow-hidden hover:border-line-strong transition-colors"
                        >
                          <img
                            src={src}
                            alt={`${project.title} output ${sIdx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="block w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div
                      data-testid="social-placeholder-frame"
                      className="aspect-[16/10] border border-dashed border-line-strong bg-surface bg-dot-grid flex flex-col items-center justify-center p-6 text-center gap-3"
                    >
                      <span className="inline-flex items-center justify-center w-11 h-11 border border-line-strong bg-canvas text-muted">
                        <ImageIcon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="space-y-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink">
                          Social Media Screenshot Slot
                        </p>
                        <p className="text-xs text-muted max-w-[260px] leading-relaxed">
                          Add post or page screenshots in{' '}
                          <code className="font-mono text-[11px] text-ink">public/social/</code> and list them in{' '}
                          <code className="font-mono text-[11px] text-ink">socialMedia.js</code>.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Role, Responsibilities & Contributions */}
                <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 min-w-0">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                      <span>
                        {String(idx + 1).padStart(2, '0')}
                        {project.platform ? ` · ${project.platform}` : ''}
                      </span>
                      {project.isPlaceholder ? (
                        <span className="border border-line-strong bg-surface px-2 py-0.5 text-[10px] text-ink">
                          Ready for screenshots
                        </span>
                      ) : (
                        project.period && <span>{project.period}</span>
                      )}
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                      {project.title}
                    </h2>

                    {project.role && (
                      <p className="font-mono text-xs text-muted">{project.role}</p>
                    )}

                    {project.description && (
                      <p className="text-sm text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                        {project.description}
                      </p>
                    )}

                    {responsibilities.length > 0 && (
                      <div className="pt-3 border-t border-line space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                          Responsibilities &amp; contributions
                        </p>
                        <ul className="space-y-1.5 text-sm text-muted">
                          {responsibilities.map((item, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2.5">
                              <span className="font-mono text-subtle shrink-0" aria-hidden="true">
                                —
                              </span>
                              <span className="break-words [overflow-wrap:anywhere]">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {/* Footer Navigation CTA */}
      <div className="mt-12 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Want to see the hands-on customer &amp; community roles that shaped my communication style?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/other-experience"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface transition-colors"
          >
            <span>Other Work Experiences</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity"
          >
            <span>Get in Touch</span>
          </Link>
        </div>
      </div>

      <ScreenshotLightbox
        item={lightboxState.item}
        activeIndex={lightboxState.index}
        onChangeIndex={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
        onClose={() => setLightboxState({ item: null, index: 0 })}
        triggerRef={triggerRef}
      />
    </Section>
  )
}

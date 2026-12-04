import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { certificationsData } from '../data/certifications'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { DURATION, EASE, EASE_OUT_EXPO } from '../lib/motion'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

function CertificateZoomModal({ items, activeIndex, onChangeIndex, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [zoomed, setZoomed] = useState(false)

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const cert = isOpen ? items[activeIndex] : null
  const hasMultiple = items.length > 1
  const imageSrc = typeof cert?.image === 'string' ? cert.image.trim() : ''

  useFocusTrap(dialogRef, isOpen, onClose, triggerRef)

  // Reset zoom level whenever switching certificates or closing
  useEffect(() => {
    setZoomed(false)
  }, [activeIndex])

  const handlePrev = useCallback(() => {
    if (items.length <= 1 || activeIndex === null) return
    onChangeIndex((activeIndex - 1 + items.length) % items.length)
  }, [items.length, activeIndex, onChangeIndex])

  const handleNext = useCallback(() => {
    if (items.length <= 1 || activeIndex === null) return
    onChangeIndex((activeIndex + 1) % items.length)
  }, [items.length, activeIndex, onChangeIndex])

  // Keyboard Left / Right arrow navigation while modal is open
  useEffect(() => {
    if (!isOpen || items.length <= 1) return
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, items.length, handlePrev, handleNext])

  return (
    <AnimatePresence>
      {cert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast }}
            onClick={onClose}
            aria-hidden="true"
            data-testid="cert-modal-backdrop"
            className="fixed inset-0 bg-black/85 backdrop-blur-[3px]"
          />

          {/* Zoom-In Modal Dialog */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            tabIndex={-1}
            data-testid="cert-modal"
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.84, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto overscroll-contain border border-line-strong bg-canvas text-ink focus:outline-none"
          >
            {/* Top Toolbar: Counter, Zoom Toggle, Close */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-canvas/95 backdrop-blur-sm px-4 sm:px-6 py-3.5">
              <span
                data-testid="cert-modal-counter"
                aria-live="polite"
                className="font-mono text-xs text-muted tabular-nums"
              >
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-pressed={zoomed}
                  aria-label={zoomed ? 'Zoom out certificate preview' : 'Zoom in certificate preview'}
                  data-testid="cert-modal-zoom"
                  className="interactive-btn inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border border-line bg-canvas font-mono text-[11px] text-ink hover:border-line-strong hover:bg-surface"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom Out</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom In</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  data-testid="cert-modal-close"
                  className="interactive-btn inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-line-strong bg-canvas text-muted hover:text-ink hover:bg-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Widescreen Zoomable Certificate Stage */}
            <div data-testid="cert-modal-stage" className="relative bg-surface border-b border-line">
              <div
                className={`relative w-full aspect-[16/10] max-h-[64vh] flex items-center justify-center ${
                  zoomed ? 'overflow-auto' : 'overflow-hidden'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={cert.id || cert.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                    animate={{
                      opacity: 1,
                      scale: zoomed ? 1.65 : 1,
                    }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: EASE }}
                    onClick={() => setZoomed((z) => !z)}
                    className={`w-full h-full flex items-center justify-center origin-center ${
                      zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={cert.imageAlt || `${cert.title} certificate`}
                        className="block w-full h-full object-contain select-none"
                      />
                    ) : (
                      <div className="w-full h-full bg-dot-grid flex flex-col items-center justify-center p-6 sm:p-10 text-center gap-3">
                        <span className="inline-flex items-center justify-center w-14 h-14 border border-line-strong bg-canvas text-muted">
                          <ImageIcon className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-xs uppercase tracking-wider text-ink">
                          Certificate Image Placeholder
                        </p>
                        <p className="text-xs text-muted max-w-sm leading-relaxed">
                          Drop your certificate photo inside{' '}
                          <code className="font-mono text-[11px] text-ink">public/certifications/</code>{' '}
                          and set <code className="font-mono text-[11px] text-ink">image</code> in{' '}
                          <code className="font-mono text-[11px] text-ink">src/data/certifications.js</code>.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Prev / Next Arrows — centered vertically on left & right edges of stage */}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous certificate"
                    data-testid="cert-modal-prev"
                    className="z-10 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-line-strong bg-canvas/95 text-ink hover:bg-invert-bg hover:text-invert-fg active:scale-95 transition-all duration-150"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next certificate"
                    data-testid="cert-modal-next"
                    className="z-10 absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-line-strong bg-canvas/95 text-ink hover:bg-invert-bg hover:text-invert-fg active:scale-95 transition-all duration-150"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Title & Description Panel */}
            <div className="px-5 sm:px-7 py-5 sm:py-6 space-y-2.5">
              <h2
                id="cert-modal-title"
                className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]"
              >
                {cert.title}
              </h2>
              {cert.description && (
                <p
                  data-testid="cert-modal-description"
                  className="text-sm sm:text-[15px] text-muted leading-relaxed break-words [overflow-wrap:anywhere]"
                >
                  {cert.description}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default function CertificationsPage({ data = certificationsData }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.certifications) || data

  const items = useMemo(
    () => (Array.isArray(source?.items) ? source.items.filter((c) => c && c.title) : []),
    [source]
  )

  const [activeIndex, setActiveIndex] = useState(null)
  const triggerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const handleOpenCert = (index, el) => {
    triggerRef.current = el
    setActiveIndex(index)
  }

  return (
    <Section
      id="certifications"
      label="certifications"
      heading="Certificates &"
      headingAccent="achievements."
      headingLevel="h1"
      description={source?.intro}
      texture="dots"
      className="border-b-0"
    >
      {/* Unified Filter-Free Certificate Showcase Cards Grid */}
      {items.length === 0 ? (
        <p
          data-testid="certifications-empty"
          className="py-12 font-mono text-xs text-muted border-y border-line"
        >
          // no certifications added yet
        </p>
      ) : (
        <div
          data-testid="certifications-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((cert, idx) => {
            const imageSrc = typeof cert.image === 'string' ? cert.image.trim() : ''

            return (
              <Reveal
                key={cert.id || cert.title}
                variant="scale"
                delay={(idx % 3) * 0.16 + Math.floor(idx / 3) * 0.08}
              >
                <article
                  data-testid="cert-card"
                  className="interactive-card group relative flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
                >
                  {/* Top: Certificate Photo or Clean Monochrome Image Placeholder */}
                  <div className="relative aspect-[16/10] bg-surface border-b border-line overflow-hidden shrink-0">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={cert.imageAlt || `${cert.title} certificate`}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className={`block w-full h-full object-cover object-center ${
                          shouldReduceMotion
                            ? ''
                            : 'transition-transform duration-500 ease-out group-hover:scale-[1.06]'
                        }`}
                      />
                    ) : (
                      <div
                        data-testid="cert-image-placeholder"
                        className="relative w-full h-full bg-dot-grid flex flex-col items-center justify-center p-5 text-center gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-3 border border-dashed border-line-strong/60 pointer-events-none"
                        />
                        <span className="inline-flex items-center justify-center w-11 h-11 border border-line-strong bg-canvas text-muted group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-200">
                          <ImageIcon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
                          Certificate Photo
                        </p>
                        <p className="font-mono text-[10px] text-subtle">
                          public/certifications/
                        </p>
                      </div>
                    )}

                    {/* Hover Zoom Affordance Badge */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-line-strong bg-canvas/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink opacity-90 group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-200"
                    >
                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                      <span>Zoom</span>
                    </span>
                  </div>

                  {/* Bottom: Clean Title Only */}
                  <div className="p-4 sm:p-5 flex-1 flex items-center justify-between gap-3 min-w-0">
                    <h2 className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                      <button
                        type="button"
                        data-testid="cert-card-trigger"
                        onClick={(e) => handleOpenCert(idx, e.currentTarget)}
                        className="text-left w-full after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {cert.title}
                      </button>
                    </h2>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      )}

      {/* Next Navigation CTA */}
      <Reveal delay={0.14} className="mt-10 border border-line bg-canvas p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-base font-semibold text-ink">
            Want to see my skills, experience, and full digital CV?
          </p>
          <p className="text-xs sm:text-sm text-muted">
            Explore my Skills &amp; Resume page or inspect my shipped web projects.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/skills-resume"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
          >
            <span>Skills &amp; Digital CV</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/web-development"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
          >
            <span>Web Dev Projects</span>
          </Link>
        </div>
      </Reveal>

      <CertificateZoomModal
        items={items}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        triggerRef={triggerRef}
      />
    </Section>
  )
}

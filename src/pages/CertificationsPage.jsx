import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { certificationsData, getCertificationCategories } from '../data/certifications'
import { normalizeExternalUrl } from '../data/projects'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { DURATION, EASE, SPRING } from '../lib/motion'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

function CertificateModal({ cert, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  useFocusTrap(dialogRef, Boolean(cert), onClose, triggerRef)

  const verifyUrl = normalizeExternalUrl(cert?.credentialUrl)
  const imageSrc = typeof cert?.image === 'string' ? cert.image.trim() : ''
  const competencies = Array.isArray(cert?.competencies)
    ? cert.competencies.filter(Boolean)
    : []

  return (
    <AnimatePresence>
      {cert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast }}
            onClick={onClose}
            aria-hidden="true"
            data-testid="cert-modal-backdrop"
            className="fixed inset-0 bg-black/80 backdrop-blur-[3px]"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            tabIndex={-1}
            data-testid="cert-modal"
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: EASE }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain border border-line-strong bg-canvas text-ink focus:outline-none"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-canvas/95 backdrop-blur-sm px-5 sm:px-7 py-4">
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {cert.category}
                  {cert.year ? ` · ${cert.year}` : ''}
                </p>
                <h2
                  id="cert-modal-title"
                  className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]"
                >
                  {cert.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate details"
                data-testid="cert-modal-close"
                className="interactive-btn shrink-0 inline-flex items-center justify-center min-w-[38px] min-h-[38px] border border-line-strong bg-canvas text-muted hover:text-ink hover:bg-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Visual Preview or Architectural Credential Plaque */}
              {imageSrc ? (
                <div className="border border-line bg-surface aspect-[16/10] flex items-center justify-center overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={cert.imageAlt || `${cert.title} certificate`}
                    className="block w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="relative border border-line bg-surface bg-dot-grid p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-ink/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-ink/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-ink/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-ink/50"
                  />
                  <span className="inline-flex items-center justify-center w-12 h-12 border border-line-strong bg-canvas text-ink">
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1 max-w-md">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      Certificate of Completion
                    </p>
                    <p className="font-display text-base sm:text-lg font-semibold text-ink">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-muted">{cert.issuer}</p>
                  </div>
                  {cert.hours && (
                    <span className="border border-line-strong bg-canvas px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink">
                      {cert.hours} · {cert.period || cert.year}
                    </span>
                  )}
                </div>
              )}

              {/* Metadata Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-line py-4 text-xs">
                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Issuing Organization
                  </dt>
                  <dd className="text-ink font-medium">{cert.issuer}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Completion Period
                  </dt>
                  <dd className="text-ink font-medium">{cert.period || cert.year}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Accredited Hours
                  </dt>
                  <dd className="text-ink font-medium">{cert.hours || 'Verified'}</dd>
                </div>
              </dl>

              {cert.summary && (
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    // training overview
                  </p>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {cert.summary}
                  </p>
                </div>
              )}

              {competencies.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Core competencies covered
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {competencies.map((skill) => (
                      <li
                        key={skill}
                        className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {verifyUrl && (
                <div className="pt-2">
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="cert-modal-verify"
                    className="interactive-btn inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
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
  const stats = useMemo(
    () => (Array.isArray(source?.stats) ? source.stats.filter((s) => s && s.label) : []),
    [source]
  )
  const categories = useMemo(() => getCertificationCategories(items), [items])

  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCert, setSelectedCert] = useState(null)
  const triggerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const filterOptions = useMemo(
    () => (categories.length > 1 ? ['All', ...categories] : []),
    [categories]
  )

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All' || filterOptions.length === 0) return items
    return items.filter((item) => item.category === activeCategory)
  }, [items, activeCategory, filterOptions.length])

  const handleOpenCert = (cert, el) => {
    triggerRef.current = el
    setSelectedCert(cert)
  }

  return (
    <Section
      id="certifications"
      label="certifications & training"
      heading="Verified credentials &"
      headingAccent="formal training."
      headingLevel="h1"
      description={source?.intro}
      texture="dots"
      className="border-b-0"
    >
      {/* Compact Credentials Summary Strip */}
      {stats.length > 0 && (
        <dl
          data-testid="certifications-stats"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          {stats.map((stat, idx) => (
            <Reveal
              key={stat.label}
              variant="scale"
              delay={idx * 0.14}
              className="border border-line bg-canvas p-4 sm:p-5 space-y-1 min-w-0"
            >
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                {stat.label}
              </dt>
              <dd className="font-display text-2xl font-semibold tracking-tight text-ink tabular-nums">
                {stat.value}
              </dd>
              {stat.detail && (
                <dd className="text-xs text-muted leading-snug">{stat.detail}</dd>
              )}
            </Reveal>
          ))}
        </dl>
      )}

      {/* Category Filter Tabs (only shown when > 1 category exists) */}
      {filterOptions.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter certifications by category"
          className="flex items-center gap-6 overflow-x-auto border-b border-line mb-7 pb-px"
        >
          {filterOptions.map((cat) => {
            const isActive = activeCategory === cat
            const count =
              cat === 'All' ? items.length : items.filter((c) => c.category === cat).length

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-3 text-sm whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
                }`}
              >
                <span>{cat}</span>
                <span className="ml-1.5 font-mono text-[11px] text-subtle tabular-nums">
                  {count}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-indicator"
                    transition={SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}

      {/* Responsive Animated Certificate Cards Grid */}
      {filteredItems.length === 0 ? (
        <p
          data-testid="certifications-empty"
          className="py-12 font-mono text-xs text-muted border-y border-line"
        >
          // no certifications listed in this category yet
        </p>
      ) : (
        <div
          data-testid="certifications-grid"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredItems.map((cert, idx) => {
            const imageSrc = typeof cert.image === 'string' ? cert.image.trim() : ''
            const verifyUrl = normalizeExternalUrl(cert.credentialUrl)
            const competencies = Array.isArray(cert.competencies)
              ? cert.competencies.filter(Boolean)
              : []

            return (
              <Reveal
                key={`${activeCategory}-${cert.id || cert.title}`}
                variant="scale"
                delay={idx * 0.2}
              >
                <article
                  data-testid="cert-card"
                  className="interactive-card group relative flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
                >
                  {/* Top Visual Header: Real Certificate Image or Editorial Monochrome Credential Plaque */}
                  <div className="relative aspect-[16/10] bg-surface border-b border-line overflow-hidden shrink-0">
                    {imageSrc ? (
                      <>
                        <img
                          src={imageSrc}
                          alt={cert.imageAlt || `${cert.title} certificate preview`}
                          width={800}
                          height={500}
                          loading="lazy"
                          decoding="async"
                          className={`block w-full h-full object-cover object-top ${
                            shouldReduceMotion
                              ? ''
                              : 'transition-transform duration-500 ease-out group-hover:scale-[1.06]'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-line-strong bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink"
                        >
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          <span>Preview</span>
                        </span>
                      </>
                    ) : (
                      <div className="relative w-full h-full bg-hairline-grid p-5 flex flex-col justify-between">
                        {/* Corner registration brackets */}
                        <span
                          aria-hidden="true"
                          className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-line-strong"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-line-strong"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-line-strong"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-line-strong"
                        />

                        <div className="flex items-center justify-between gap-2 relative z-10">
                          <span className="inline-flex items-center justify-center w-10 h-10 border border-line-strong bg-canvas text-ink group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-200">
                            <Award className="w-5 h-5" aria-hidden="true" />
                          </span>
                          {cert.status && (
                            <span className="inline-flex items-center gap-1.5 border border-line-strong bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
                              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                              <span>{cert.status}</span>
                            </span>
                          )}
                        </div>

                        <div className="relative z-10 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                            {cert.credentialId || 'Verified Training'}
                          </p>
                          <p className="font-display text-sm sm:text-base font-semibold text-ink line-clamp-2 leading-snug">
                            {cert.issuer}
                          </p>
                        </div>

                        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted pt-2 border-t border-line">
                          <span>{cert.hours || 'Accredited'}</span>
                          <span className="tabular-nums text-ink">{cert.year}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Details Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                    <div className="space-y-3 min-w-0">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        <span className="tabular-nums truncate">
                          <span className="text-ink">
                            {cert.num || String(idx + 1).padStart(2, '0')}
                          </span>
                          {cert.category ? ` · ${cert.category}` : ''}
                        </span>
                        {cert.period && <span className="shrink-0">{cert.period}</span>}
                      </div>

                      <h2 className="font-display text-lg font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                        <button
                          type="button"
                          data-testid="cert-card-trigger"
                          onClick={(e) => handleOpenCert(cert, e.currentTarget)}
                          className="text-left w-full after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                          {cert.title}
                        </button>
                      </h2>

                      <div className="space-y-1 text-xs text-muted">
                        <p className="flex items-start gap-2">
                          <Building2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-subtle" aria-hidden="true" />
                          <span className="break-words [overflow-wrap:anywhere]">{cert.issuer}</span>
                        </p>
                        {(cert.hours || cert.period) && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-subtle">
                            {cert.hours && (
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>{cert.hours}</span>
                              </span>
                            )}
                            {cert.period && (
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>{cert.period}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {cert.summary && (
                        <p className="text-xs sm:text-[13px] text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                          {cert.summary}
                        </p>
                      )}

                      {competencies.length > 0 && (
                        <ul className="pt-1 flex flex-wrap gap-1.5" aria-label="Competencies covered">
                          {competencies.map((skill) => (
                            <li
                              key={skill}
                              className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted group-hover:text-ink transition-colors duration-200"
                      >
                        <span>Inspect Credential</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                          aria-hidden="true"
                        />
                      </span>

                      {verifyUrl && (
                        <a
                          href={verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="cert-card-verify"
                          aria-label={`Verify ${cert.title} credential`}
                          className="interactive-btn relative z-10 inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 bg-invert-bg text-invert-fg font-mono text-[10px] uppercase tracking-wider hover:opacity-90"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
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
            Want to see my full technical skills, experience, and CV?
          </p>
          <p className="text-xs sm:text-sm text-muted">
            Explore my complete Skills &amp; Digital CV or inspect my shipped client websites.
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

      <CertificateModal
        cert={selectedCert}
        triggerRef={triggerRef}
        onClose={() => setSelectedCert(null)}
      />
    </Section>
  )
}

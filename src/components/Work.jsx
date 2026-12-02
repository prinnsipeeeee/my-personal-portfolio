import { useMemo, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Images } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import {
  projectsData,
  getProjectImages,
  normalizeExternalUrl,
} from '../data/projects'
import { SPRING } from '../lib/motion'
import Section from './Section'
import Reveal from './Reveal'
import ProjectModal from './ProjectModal'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'landing', label: 'Landing pages' },
  { id: 'system', label: 'Web systems' },
]

export default function Work({ data = projectsData, headingLevel = 'h1' }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.projects) || data

  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProjectKey, setSelectedProjectKey] = useState(null)
  const triggerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // Sort so landing pages always appear first in 'All'
  const orderedProjects = useMemo(() => {
    const valid = (Array.isArray(source) ? source : []).filter((p) => p && p.title)
    return [...valid].sort((a, b) => {
      const aRank = a.type === 'landing' ? 0 : 1
      const bRank = b.type === 'landing' ? 0 : 1
      return aRank - bRank
    })
  }, [source])

  const counts = useMemo(
    () => ({
      all: orderedProjects.length,
      landing: orderedProjects.filter((p) => p.type === 'landing').length,
      system: orderedProjects.filter((p) => p.type === 'system').length,
    }),
    [orderedProjects]
  )

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return orderedProjects
    return orderedProjects.filter((p) => p.type === activeFilter)
  }, [orderedProjects, activeFilter])

  const handleFilterKeyDown = (e) => {
    const idx = FILTERS.findIndex((f) => f.id === activeFilter)
    let nextIdx = -1
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % FILTERS.length
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + FILTERS.length) % FILTERS.length
    if (e.key === 'Home') nextIdx = 0
    if (e.key === 'End') nextIdx = FILTERS.length - 1
    if (nextIdx >= 0) {
      e.preventDefault()
      const next = FILTERS[nextIdx]
      setActiveFilter(next.id)
      document.getElementById(`work-filter-${next.id}`)?.focus()
    }
  }

  const selectedProject = useMemo(() => {
    if (!selectedProjectKey) return null
    return orderedProjects.find((p) => (p.id || p.title) === selectedProjectKey) || null
  }, [orderedProjects, selectedProjectKey])

  const handleOpenProject = (project, buttonEl) => {
    triggerRef.current = buttonEl
    setSelectedProjectKey(project.id || project.title)
  }

  return (
    <Section
      id="work"
      label="web development"
      heading="Websites & interfaces"
      headingAccent="built to perform."
      headingLevel={headingLevel}
      description="Responsive, user-friendly client websites and functional web systems. Click any card to inspect the full slideshow and technical breakdown."
    >
      {/* Text Filter Tabs with Sliding Monochrome Indicator */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        onKeyDown={handleFilterKeyDown}
        className="flex items-center gap-6 overflow-x-auto border-b border-line mb-6 pb-px"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id
          return (
            <button
              key={filter.id}
              id={`work-filter-${filter.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="work-project-list"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveFilter(filter.id)}
              className={`relative pb-3 text-sm whitespace-nowrap transition-colors duration-150 ${
                isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
              }`}
            >
              <span>{filter.label}</span>
              <span className="ml-1.5 font-mono text-[11px] text-subtle tabular-nums">
                {counts[filter.id]}
              </span>
              {isActive && (
                <motion.span
                  layoutId="work-filter-indicator"
                  transition={SPRING}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Compact Multi-Column Half-Image / Half-Description Card Grid */}
      <div
        id="work-project-list"
        role="tabpanel"
        aria-labelledby={`work-filter-${activeFilter}`}
      >
        {filteredProjects.length === 0 ? (
          <p className="py-12 font-mono text-xs text-muted border-y border-line">
            // no projects in this category yet
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProjects.map((project, idx) => {
              const typeLabel = project.type === 'system' ? 'Web system' : 'Landing page'
              const stackList = Array.isArray(project.stack) ? project.stack.filter(Boolean) : []
              const visibleStack = stackList.slice(0, 3)
              const extraStackCount = Math.max(0, stackList.length - visibleStack.length)
              const slides = getProjectImages(project)
              const coverImage = slides[0]?.src || ''
              const liveUrl = normalizeExternalUrl(project.live)

              return (
                <Reveal
                  key={`${activeFilter}-${project.id || project.title}`}
                  variant="scale"
                  delay={(idx % 3) * 0.18 + Math.floor(idx / 3) * 0.1}
                >
                  <article
                    data-testid="work-card"
                    data-project-type={project.type}
                    className="interactive-card group relative flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
                  >
                    {/* Top Half: Preview Image (auto-hidden when blank) */}
                    {coverImage && (
                      <div className="relative aspect-[16/10] bg-surface overflow-hidden border-b border-line shrink-0">
                        <img
                          src={coverImage}
                          alt={`${project.title} preview`}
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

                        {slides.length > 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 border border-line-strong bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink tabular-nums"
                          >
                            <Images className="w-3 h-3" aria-hidden="true" />
                            <span>{slides.length}</span>
                          </span>
                        )}
                      </div>
                    )}

                    {/* Bottom Half: Compact Structured Description & Actions */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                      <div className="min-w-0">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-subtle mb-2">
                          <span className="inline-flex items-center gap-1.5 tabular-nums truncate">
                            <span className="text-ink">{String(idx + 1).padStart(2, '0')}</span>
                            <span aria-hidden="true">·</span>
                            <span>{typeLabel}</span>
                          </span>
                          {project.year && <span className="shrink-0 tabular-nums">{project.year}</span>}
                        </div>

                        <h3 className="font-display text-lg font-semibold tracking-tight text-ink leading-snug">
                          <button
                            type="button"
                            data-testid="work-row"
                            data-project-type={project.type}
                            onClick={(e) => handleOpenProject(project, e.currentTarget)}
                            className="text-left w-full break-words [overflow-wrap:anywhere] after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                          >
                            {project.title}
                          </button>
                        </h3>

                        {project.description && (
                          <p className="mt-2 text-xs sm:text-[13px] text-muted leading-relaxed line-clamp-3 break-words [overflow-wrap:anywhere]">
                            {project.description}
                          </p>
                        )}

                        {visibleStack.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                            {visibleStack.map((tech) => (
                              <li
                                key={tech}
                                className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink"
                              >
                                {tech}
                              </li>
                            ))}
                            {extraStackCount > 0 && (
                              <li className="border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle">
                                +{extraStackCount}
                              </li>
                            )}
                          </ul>
                        )}
                      </div>

                      <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted group-hover:text-ink transition-colors duration-200"
                        >
                          <span>{slides.length > 1 ? 'Slideshow' : 'Details'}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                            aria-hidden="true"
                          />
                        </span>

                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="work-card-live"
                            aria-label={`Visit ${project.title} live website`}
                            className="interactive-btn relative z-10 inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 bg-invert-bg text-invert-fg font-mono text-[10px] uppercase tracking-wider hover:opacity-90"
                          >
                            <span>Live</span>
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
      </div>

      {/* Project Detail Slideshow Modal */}
      <ProjectModal
        project={selectedProject}
        triggerRef={triggerRef}
        onClose={() => setSelectedProjectKey(null)}
      />
    </Section>
  )
}

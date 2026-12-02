import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { videoEditingData } from '../data/videoEditing'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import VideoPlayer from '../components/VideoPlayer'

export default function VideoEditingPage({ data = videoEditingData }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.videoEditing) || data

  const samples = Array.isArray(source?.samples)
    ? source.samples.filter((s) => s && s.title)
    : []
  const capabilities = Array.isArray(source?.capabilities)
    ? source.capabilities.filter(Boolean)
    : []

  return (
    <Section
      id="video-editing"
      label="video editing · church reels"
      heading="Church Reels &"
      headingAccent="vertical storytelling."
      headingLevel="h1"
      description={source?.intro}
      className="border-b-0"
    >
      {/* Compact Capabilities Strip */}
      {capabilities.length > 0 && (
        <Reveal delay={0.04}>
          <ul
            aria-label="Video editing capabilities"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
          >
            {capabilities.map((cap, idx) => (
              <li
                key={idx}
                className="border border-line bg-surface/50 px-3.5 py-2.5 text-xs text-ink flex items-start gap-2"
              >
                <span className="font-mono text-[10px] text-subtle tabular-nums shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug">{cap}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {/* Side-by-Side Responsive Church Reels Grid */}
      {samples.length === 0 ? (
        <p className="py-10 font-mono text-xs text-muted border-y border-line">
          // no video editing samples added yet
        </p>
      ) : (
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
          data-testid="video-samples-list"
        >
          {samples.map((sample, idx) => {
            const techniques = Array.isArray(sample.techniques)
              ? sample.techniques.filter(Boolean)
              : []

            return (
              <Reveal
                key={sample.id || sample.title}
                variant="scale"
                delay={Math.min(idx * 0.1, 0.36)}
              >
                <article
                  data-testid="video-sample-card"
                  className="interactive-card flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
                >
                  {/* Top: Vertical Reel Player Frame */}
                  <div className="p-3.5 bg-surface/40 border-b border-line flex items-center justify-center">
                    <VideoPlayer sample={sample} />
                  </div>

                  {/* Bottom: Compact Reel Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        <span className="tabular-nums truncate">
                          {String(idx + 1).padStart(2, '0')}
                          {sample.category ? ` · ${sample.category}` : ''}
                        </span>
                        {sample.duration ? (
                          <span className="shrink-0 tabular-nums">{sample.duration}</span>
                        ) : (
                          sample.isPlaceholder && (
                            <span className="shrink-0 border border-line-strong bg-surface px-1.5 py-0.5 text-[9px] text-ink">
                              Ready
                            </span>
                          )
                        )}
                      </div>

                      <h2 className="font-display text-lg font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                        {sample.title}
                      </h2>

                      {sample.description && (
                        <p className="text-xs sm:text-[13px] text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                          {sample.description}
                        </p>
                      )}

                      {(sample.role || sample.editingStyle) && (
                        <dl className="pt-2 border-t border-line space-y-1.5 text-xs">
                          {sample.role && (
                            <div className="flex items-baseline justify-between gap-2">
                              <dt className="font-mono text-[10px] uppercase text-subtle">Role</dt>
                              <dd className="text-ink text-right">{sample.role}</dd>
                            </div>
                          )}
                          {sample.editingStyle && (
                            <div>
                              <dt className="font-mono text-[10px] uppercase text-subtle">Style</dt>
                              <dd className="text-muted leading-snug mt-0.5">{sample.editingStyle}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </div>

                    {techniques.length > 0 && (
                      <ul className="pt-3 border-t border-line flex flex-wrap gap-1.5">
                        {techniques.map((tech) => (
                          <li
                            key={tech}
                            className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink"
                          >
                            {tech}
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
      )}

      {/* Next Navigation CTA */}
      <Reveal delay={0.1} className="mt-10 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Looking for clean church Reels or vertical short-form video editing?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/social-media"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
          >
            <span>Social Media Work</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
          >
            <span>Inquire About Editing</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  )
}

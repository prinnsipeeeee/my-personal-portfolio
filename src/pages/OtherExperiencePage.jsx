import { Link } from 'react-router-dom'
import { ArrowRight, Camera } from 'lucide-react'
import { otherExperienceData } from '../data/otherExperience'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function OtherExperiencePage({ data = otherExperienceData }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.otherExperience) || data
  const roles = Array.isArray(source?.roles) ? source.roles : []

  return (
    <Section
      id="other-experience"
      label="other work experiences"
      heading="Real-world work,"
      headingAccent="transferable grit."
      headingLevel="h1"
      description={source?.intro}
      texture="dots"
      className="border-b-0"
    >
      {/* Side-by-Side 3-Column Card Grid with Photo Slot on Top */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        data-testid="other-experience-list"
      >
        {roles.map((item, idx) => {
          const photoSrc = typeof item.image === 'string' ? item.image.trim() : ''

          return (
            <Reveal key={item.id} variant="scale" delay={idx * 0.22}>
              <article
                data-testid={`other-role-${item.id}`}
                className="interactive-card group flex flex-col h-full border border-line bg-canvas hover:border-line-strong overflow-hidden"
              >
                {/* Top Photo Frame (shows real photo when added, or clean upload slot) */}
                <div className="border-b border-line bg-surface/40 shrink-0">
                  {photoSrc ? (
                    <div className="aspect-[16/10] bg-surface overflow-hidden">
                      <img
                        src={photoSrc}
                        alt={item.imageAlt || item.role}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                  ) : (
                    <div
                      data-testid="other-photo-placeholder"
                      className="aspect-[16/10] bg-surface bg-dot-grid flex flex-col items-center justify-center p-5 text-center gap-2"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 border border-line-strong bg-canvas text-muted">
                        <Camera className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
                        Work Photo Slot (16:10)
                      </p>
                      <p className="text-[11px] text-muted max-w-[220px] leading-snug">
                        Add photo to <code className="font-mono text-[10px] text-ink">public/other/</code> &amp; update{' '}
                        <code className="font-mono text-[10px] text-ink">otherExperience.js</code>.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom: Role Details, Responsibilities & Transferable Skills */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                      <span className="tabular-nums truncate">
                        {item.num} · {item.category}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold tracking-tight text-ink leading-snug">
                      {item.role}
                    </h2>

                    <p className="text-xs sm:text-[13px] text-muted leading-relaxed">
                      {item.summary}
                    </p>

                    {item.responsibilities?.length > 0 && (
                      <ul className="pt-2 border-t border-line space-y-1.5 text-xs text-muted leading-relaxed">
                        {item.responsibilities.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="font-mono text-subtle shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="space-y-3 pt-3 border-t border-line">
                    {item.skillsGained?.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5">
                        {item.skillsGained.map((skill) => (
                          <li
                            key={skill}
                            className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.takeaway && (
                      <blockquote className="border-l-2 border-ink pl-3 text-[11px] text-ink italic leading-relaxed">
                        “{item.takeaway}”
                      </blockquote>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {/* Next Step CTA */}
      <Reveal delay={0.12} className="mt-10 border border-line bg-canvas p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-base font-semibold text-ink">
            Ready to review all capabilities in one place?
          </p>
          <p className="text-xs sm:text-sm text-muted">
            View my organized Skills &amp; Digital CV or download the PDF copy directly.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/skills-resume"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
          >
            <span>Skills &amp; Digital CV</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
          >
            <span>Contact Me</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  )
}

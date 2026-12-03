import { Link } from 'react-router-dom'
import { Download, ArrowRight } from 'lucide-react'
import { profileData } from '../data/profile'
import { skillsData } from '../data/skills'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import Stack from '../components/Stack'
import Experience from '../components/Experience'

export default function SkillsResumePage() {
  const pillars = skillsData.pillars || []

  return (
    <>
      {/* Top Digital CV & Compact 3-Column Capability Pillars */}
      <Section
        id="skills-resume"
        label="skills & resume"
        heading="Capabilities &"
        headingAccent="digital CV."
        headingLevel="h1"
        description="Organized breakdown of my technical, creative, and professional capabilities—alongside formal training, experience, and downloadable PDF CV."
      >
        {/* Prominent Downloadable CV Bar */}
        <Reveal delay={0.04} className="mb-8 border border-line-strong bg-surface/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              Curriculum Vitae · PDF
            </p>
            <p className="font-display text-base sm:text-lg font-semibold text-ink">
              {profileData.name} — {profileData.identityLine}
            </p>
            <p className="text-xs text-muted">
              {profileData.location} · {profileData.email}
            </p>
          </div>

          {profileData.cvPath && (
            <a
              href={profileData.cvPath}
              download
              data-testid="resume-download-cv"
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90 shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          )}
        </Reveal>

        {/* 3 Core Pillars Side-by-Side (Technical, Creative, Professional) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          data-testid="skills-pillars"
        >
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.id} variant="scale" delay={idx * 0.22}>
              <div
                data-testid={`skill-pillar-${pillar.id}`}
                className="interactive-card flex flex-col h-full border border-line bg-canvas hover:border-line-strong p-5 space-y-4 min-w-0"
              >
                <div className="space-y-1.5 pb-3 border-b border-line">
                  <p className="font-mono text-[10px] text-subtle tabular-nums">
                    {pillar.num}
                  </p>
                  <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {pillar.label}
                  </h2>
                  <p className="text-xs text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-3 min-w-0">
                  {pillar.items.map((item) => (
                    <li
                      key={item.name}
                      className="pb-3 last:pb-0 border-b last:border-b-0 border-line space-y-1 min-w-0"
                    >
                      <h3 className="font-display text-sm font-semibold text-ink break-words [overflow-wrap:anywhere]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Supporting Tools & Technologies */}
      <Stack headingLevel="h2" />

      {/* Formal Web Dev Experience, Education & Certifications */}
      <Experience />

      {/* Cross-link to Certifications, Other Work Experiences & Contact */}
      <section className="py-10 bg-canvas">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="border border-line p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="font-display text-base font-semibold text-ink">
                Explore my dedicated Certifications &amp; Other Work pages
              </p>
              <p className="text-xs sm:text-sm text-muted">
                TESDA Java NC III training credentials plus hands-on customer &amp; community roles.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/certifications"
                data-testid="resume-certifications-link"
                className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
              >
                <span>Certifications</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/other-experience"
                className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 border border-line text-muted hover:text-ink hover:border-line-strong font-mono text-xs uppercase tracking-wide"
              >
                <span>Other Work</span>
              </Link>
              <Link
                to="/contact"
                className="interactive-btn inline-flex items-center gap-2 min-h-[38px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import portraitImg from '../../assets/formal-pic.jpg'
import { profileData } from '../data/profile'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function AboutPage() {
  const { about } = profileData
  const paragraphs = (about?.paragraphs || []).filter(Boolean)
  const facts = (about?.quickFacts || []).filter((item) => item.label && item.value)
  const values = (about?.values || []).filter((item) => item.title && item.description)

  return (
    <>
      <Section
        id="about"
        label="about me"
        heading={about?.heading || 'About'}
        headingAccent={about?.headingAccent}
        headingLevel="h1"
        description={profileData.identityLine}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Authentic Story + Quick Facts */}
          <div className="lg:col-span-7 space-y-10 min-w-0">
            {paragraphs.length > 0 && (
              <div className="space-y-5 text-sm sm:text-base text-muted leading-relaxed">
                {paragraphs.map((text, idx) => (
                  <Reveal key={idx} variant="left" delay={idx * 0.16} as="p">
                    {text}
                  </Reveal>
                ))}
              </div>
            )}

            {facts.length > 0 && (
              <Reveal delay={0.32}>
                <h2 className="font-mono text-[11px] uppercase tracking-wider text-subtle mb-3">
                  Quick facts
                </h2>
                <dl className="border-t border-line divide-y divide-line">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                    >
                      <dt className="sm:col-span-4 font-mono text-xs text-subtle">
                        {fact.label}
                      </dt>
                      <dd className="sm:col-span-8 text-ink font-sans">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>

          {/* Right: Monochrome Framed Portrait */}
          <Reveal variant="right" delay={0.22} className="lg:col-span-5">
            <figure className="max-w-xs sm:max-w-sm lg:max-w-none mx-auto lg:mx-0">
              <div className="relative border border-line p-2 bg-canvas">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <img
                    src={portraitImg}
                    alt={about?.portraitAlt || `${profileData.name} portrait`}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top grayscale contrast-[1.06] hover:grayscale-0 transition-[filter] duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")",
                    }}
                  />
                </div>
              </div>
              {about?.portraitCaption && (
                <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-subtle">
                  <span>{about.portraitCaption}</span>
                  <span>01 / 01</span>
                </figcaption>
              )}
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* Work Attitude, Communication & Adaptability */}
      {values.length > 0 && (
        <Section
          id="work-attitude"
          label="how i work"
          heading="Communication, attitude &"
          headingAccent="adaptability."
          description="The principles I bring to every workplace—whether building software, creating content, or working directly with customers."
          texture="dots"
          className="border-b-0"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((item, idx) => (
              <Reveal key={item.title} variant="scale" delay={idx * 0.18}>
                <div className="interactive-card h-full border border-line bg-canvas hover:border-line-strong p-6 space-y-2.5">
                  <span className="font-mono text-[11px] text-subtle tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/other-experience"
              className="interactive-btn inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-90"
            >
              <span>See Other Work Experiences</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/skills-resume"
              className="interactive-btn inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 border border-line-strong bg-canvas text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface"
            >
              <span>Skills &amp; Digital CV</span>
            </Link>
          </Reveal>
        </Section>
      )}
    </>
  )
}

import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { profileData } from '../data/profile'
import Reveal from './Reveal'

const START_YEAR = 2026

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const yearLabel =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : String(currentYear)

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const firstLetters = profileData.firstName.toUpperCase().split('')
  const lastLetters = profileData.lastName.toUpperCase().split('')

  return (
    <footer
      role="contentinfo"
      className="border-t border-line bg-canvas text-ink overflow-hidden"
    >
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-5 space-y-5">
        {/* Quick Page Directory Links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-5 border-b border-line font-mono text-xs text-muted">
          {profileData.navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              className="nav-underline-link pb-0.5 hover:text-ink transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom Meta Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-muted">
          <p data-testid="footer-copyright">
            © {yearLabel} {profileData.name}
          </p>

          <p data-testid="footer-identity">
            Front-End Web Developer · Creative Professional
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            data-testid="footer-back-to-top"
            className="interactive-btn group inline-flex items-center gap-1.5 self-start sm:self-auto min-h-[32px] px-2.5 py-1 border border-transparent hover:border-line text-muted hover:text-ink"
          >
            <ArrowUp
              className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform duration-200"
              aria-hidden="true"
            />
            <span>Back to top</span>
          </button>
        </div>
      </Reveal>

      {/* Giant Decorative Outline Name */}
      <Reveal
        delay={0.08}
        y={24}
        className="max-w-6xl mx-auto px-4 sm:px-8 pt-2 -mb-3 sm:-mb-5 md:-mb-7 select-none overflow-hidden footer-giant-fade"
      >
        <div
          aria-hidden="true"
          data-testid="footer-giant-name"
          className="flex flex-wrap items-baseline justify-between gap-x-4 font-display font-bold uppercase tracking-tighter leading-[0.88] text-[clamp(2.8rem,10.5vw,8.75rem)]"
        >
          <span className="inline-flex">
            {firstLetters.map((char, i) => (
              <span key={`f-${i}`} className="footer-outline-letter inline-block">
                {char}
              </span>
            ))}
          </span>
          <span className="inline-flex">
            {lastLetters.map((char, i) => (
              <span key={`l-${i}`} className="footer-outline-letter inline-block">
                {char}
              </span>
            ))}
          </span>
        </div>
      </Reveal>
    </footer>
  )
}

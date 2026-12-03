import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { profileData } from '../data/profile'
import { useManilaTime } from '../hooks/useManilaTime'
import { SPRING } from '../lib/motion'
import NavIcon from './NavIcon'
import ThemeToggle from './ThemeToggle'
import VisitorCounter from './VisitorCounter'

export default function Sidebar() {
  const { pathname } = useLocation()
  const manilaTime = useManilaTime(profileData.timezone)
  const shouldReduceMotion = useReducedMotion()
  const isAvailable = profileData.availability?.open
  const visibleSocials = (profileData.socials || []).filter((s) => s && s.name && s.url)

  return (
    <aside
      aria-label="Sidebar"
      data-testid="desktop-sidebar"
      className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-64 flex-col justify-between border-r border-line bg-canvas px-5 py-6 select-none overflow-y-auto"
    >
      {/* Top: Identity, Availability & Multi-Page Navigation */}
      <div className="space-y-5">
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-2"
        >
          <span className="w-9 h-9 shrink-0 border border-line-strong flex items-center justify-center font-display text-xs font-bold tracking-tight text-ink group-hover:bg-invert-bg group-hover:text-invert-fg transition-colors duration-150">
            {profileData.initials}
          </span>
          <span className="min-w-0">
            <span className="block font-display text-sm font-semibold tracking-tight text-ink truncate">
              {profileData.name}
            </span>
            <span className="block font-mono text-[11px] text-muted truncate">
              Web Dev · Creative
            </span>
          </span>
        </Link>

        {/* Monochrome Availability Status */}
        {profileData.availability?.label && (
          <div className="flex items-center gap-2.5 border-y border-line py-2.5 font-mono text-[11px] text-muted">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {isAvailable && !shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ink opacity-50" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  isAvailable ? 'bg-ink' : 'border border-muted bg-transparent'
                }`}
              />
            </span>
            <span className="leading-snug">
              {isAvailable
                ? profileData.availability.label
                : profileData.availability.closedLabel}
            </span>
          </div>
        )}

        {/* Primary Page Navigation */}
        <nav aria-label="Primary">
          <ul className="space-y-0.5">
            {profileData.navLinks.map((link) => {
              const isActive =
                link.to === '/'
                  ? pathname === '/'
                  : pathname === link.to || pathname.startsWith(`${link.to}/`)

              return (
                <li key={link.id}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={`group relative flex items-center gap-2.5 px-3 py-2 text-[13px] transition-colors duration-200 ${
                      isActive
                        ? 'text-ink font-medium'
                        : 'text-muted hover:text-ink hover:bg-surface/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active-indicator"
                        transition={SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 border-l-2 border-ink bg-surface -z-10"
                      />
                    )}
                    <span className="font-mono text-[10px] text-subtle w-4 shrink-0 tabular-nums">
                      {link.num}
                    </span>
                    <span className="inline-flex items-center gap-2.5 min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                      <NavIcon
                        name={link.icon}
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      />
                      <span className="nav-underline-link truncate pb-0.5">{link.label}</span>
                    </span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom: Visitor Counter Toggle, Theme Toggle, Live Manila Clock, Socials */}
      <div className="border-t border-line pt-4 mt-5 space-y-3.5">
        <VisitorCounter idSuffix="desktop" />

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
              Manila
            </span>
            <span
              aria-live="off"
              data-testid="sidebar-clock"
              className="block font-mono text-xs text-ink tabular-nums"
            >
              {manilaTime}
            </span>
          </div>
          <ThemeToggle />
        </div>

        {visibleSocials.length > 0 && (
          <div className="flex items-center gap-2">
            {visibleSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="interactive-btn inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-line text-muted hover:text-ink hover:border-line-strong"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={social.svg} />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}

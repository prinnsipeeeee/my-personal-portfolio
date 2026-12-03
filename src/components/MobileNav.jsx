import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { profileData } from '../data/profile'
import { useManilaTime } from '../hooks/useManilaTime'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { EASE, DURATION } from '../lib/motion'
import NavIcon from './NavIcon'
import ThemeToggle from './ThemeToggle'
import VisitorCounter from './VisitorCounter'

export default function MobileNav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const drawerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const manilaTime = useManilaTime(profileData.timezone)
  const isAvailable = profileData.availability?.open
  const visibleSocials = (profileData.socials || []).filter((s) => s && s.name && s.url)

  const closeDrawer = useCallback(() => setOpen(false), [])
  useFocusTrap(drawerRef, open, closeDrawer, menuButtonRef)

  // Close drawer automatically whenever route changes
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const activeNav = profileData.navLinks.find((link) =>
    link.to === '/'
      ? pathname === '/'
      : pathname === link.to || pathname.startsWith(`${link.to}/`)
  )

  return (
    <>
      {/* Mobile / Tablet Fixed Top Bar */}
      <header
        data-testid="mobile-topbar"
        className="lg:hidden fixed top-0 inset-x-0 z-40 h-14 border-b border-line bg-canvas/95 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between gap-3"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 min-w-0"
        >
          <span className="w-7 h-7 shrink-0 border border-line-strong flex items-center justify-center font-display text-[11px] font-bold text-ink">
            {profileData.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink truncate">
            {profileData.name}
          </span>
          {activeNav && activeNav.to !== '/' && (
            <span className="hidden sm:inline-flex items-center font-mono text-[11px] text-subtle">
              <span aria-hidden="true" className="mx-1.5">/</span>
              <span>{activeNav.label}</span>
            </span>
          )}
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            data-testid="mobile-menu-button"
            className="interactive-btn inline-flex items-center justify-center min-w-[38px] min-h-[38px] border border-line bg-canvas text-ink hover:border-line-strong"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Accessible Slide-Over Drawer */}
      <AnimatePresence>
        {open && (
          <div className="lg:hidden fixed inset-0 z-50">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast }}
              onClick={closeDrawer}
              aria-hidden="true"
              data-testid="mobile-drawer-backdrop"
              className="fixed inset-0 bg-black/65 backdrop-blur-[1px]"
            />

            {/* Drawer Panel */}
            <motion.div
              ref={drawerRef}
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              tabIndex={-1}
              data-testid="mobile-drawer"
              initial={shouldReduceMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: '-100%' }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: EASE }}
              className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-canvas border-r border-line p-5 flex flex-col justify-between overflow-y-auto focus:outline-none"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-ink truncate">
                      {profileData.name}
                    </p>
                    <p className="font-mono text-[11px] text-muted truncate">
                      Web Dev · Creative
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close navigation menu"
                    data-testid="mobile-drawer-close"
                    className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-line text-muted hover:text-ink"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {profileData.availability?.label && (
                  <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                    <span
                      className={`inline-flex rounded-full h-2 w-2 shrink-0 ${
                        isAvailable ? 'bg-ink' : 'border border-muted'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {isAvailable
                        ? profileData.availability.label
                        : profileData.availability.closedLabel}
                    </span>
                  </div>
                )}

                <nav aria-label="Mobile">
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
                            onClick={closeDrawer}
                            className={`group flex items-center gap-3 px-3 py-2.5 text-sm border-l-2 transition-colors duration-200 ${
                              isActive
                                ? 'border-ink bg-surface text-ink font-medium'
                                : 'border-transparent text-muted hover:text-ink'
                            }`}
                          >
                            <span className="font-mono text-[11px] text-subtle w-5 tabular-nums">
                              {link.num}
                            </span>
                            <span className="inline-flex items-center gap-3 transition-transform duration-200 group-hover:translate-x-1">
                              <NavIcon name={link.icon} className="w-4 h-4 shrink-0" />
                              <span className="nav-underline-link pb-0.5">{link.label}</span>
                            </span>
                          </NavLink>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </div>

              <div className="border-t border-line pt-4 mt-6 space-y-4">
                <VisitorCounter idSuffix="mobile" />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
                      Manila
                    </span>
                    <span aria-live="off" className="font-mono text-xs text-ink tabular-nums">
                      {manilaTime}
                    </span>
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
                          className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] border border-line text-muted hover:text-ink"
                        >
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d={social.svg} />
                          </svg>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

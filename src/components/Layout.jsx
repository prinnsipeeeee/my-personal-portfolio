import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { siteConfig } from '../config'
import { EASE_OUT_EXPO } from '../lib/motion'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'

const ROUTE_TITLES = {
  '/': siteConfig.siteTitle,
  '/about': 'About Me — Prince Peñaflor',
  '/web-development': 'Web Development — Prince Peñaflor',
  '/video-editing': 'Video Editing — Prince Peñaflor',
  '/social-media': 'Social Media Management — Prince Peñaflor',
  '/other-experience': 'Other Work Experiences — Prince Peñaflor',
  '/skills-resume': 'Skills & Resume — Prince Peñaflor',
  '/contact': 'Contact — Prince Peñaflor',
}

export default function Layout({ children, footer = null }) {
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()

  // Update document title & reset scroll position on every page navigation
  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || siteConfig.siteTitle
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  // Delegated tactile ripple burst on .interactive-btn clicks (skipped under reduced motion)
  useEffect(() => {
    if (shouldReduceMotion) return undefined

    const onPointerDown = (event) => {
      const target = event.target?.closest?.('.interactive-btn')
      if (!target || target.disabled) return

      const rect = target.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 2.2
      const x = event.clientX ? event.clientX - rect.left : rect.width / 2
      const y = event.clientY ? event.clientY - rect.top : rect.height / 2

      const ripple = document.createElement('span')
      ripple.className = 'click-ripple-wave'
      ripple.setAttribute('aria-hidden', 'true')
      ripple.style.width = `${size}px`
      ripple.style.height = `${size}px`
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`

      target.appendChild(ripple)

      let removed = false
      const cleanup = () => {
        if (removed) return
        removed = true
        ripple.remove()
      }
      ripple.addEventListener('animationend', cleanup, { once: true })
      window.setTimeout(cleanup, 650)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [shouldReduceMotion])

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Global Fixed Grain Texture Overlay */}
      <div className="bg-grain-overlay" aria-hidden="true" data-testid="grain-overlay" />

      {/* Monochrome Route-Opening Hairline Sweep */}
      {!shouldReduceMotion && (
        <div
          key={`route-bar-${pathname}`}
          aria-hidden="true"
          className="route-sweep-bar fixed top-0 left-0 lg:left-64 right-0 h-[3px] bg-ink z-50 pointer-events-none opacity-0"
        />
      )}

      {/* Keyboard Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Desktop Fixed Sidebar */}
      <Sidebar />

      {/* Mobile & Tablet Topbar + Drawer */}
      <MobileNav />

      {/* Main Content Shell offset for desktop sidebar & mobile topbar */}
      <div className="lg:pl-64 min-h-screen flex flex-col">
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 pt-14 lg:pt-0 focus:outline-none"
        >
          {shouldReduceMotion ? (
            <div key={pathname}>{children}</div>
          ) : (
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 30, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.56, ease: EASE_OUT_EXPO }}
            >
              {children}
            </motion.div>
          )}
        </main>
        {footer}
      </div>
    </div>
  )
}

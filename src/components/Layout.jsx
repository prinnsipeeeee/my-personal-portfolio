import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../config'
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

  // Update document title & reset scroll position on every page navigation
  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || siteConfig.siteTitle
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Global Fixed Grain Texture Overlay */}
      <div className="bg-grain-overlay" aria-hidden="true" data-testid="grain-overlay" />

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
          {children}
        </main>
        {footer}
      </div>
    </div>
  )
}

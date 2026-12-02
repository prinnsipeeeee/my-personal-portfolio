import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { flushSync } from 'react-dom'

const ThemeContext = createContext(null)

const WAVE_DURATION_MS = 680
const WAVE_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

function readStoredTheme() {
  try {
    const value = localStorage.getItem('theme')
    if (value === 'dark' || value === 'light') return value
  } catch {
    // Storage access blocked (private browsing / sandbox)
  }
  return null
}

function getSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function applyThemeToDOM(resolvedTheme, storedOverride) {
  const isDark = resolvedTheme === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute('content', storedOverride ?? 'light dark')
  }
}

function resolveWaveOrigin(originOrEvent) {
  if (typeof window === 'undefined') return { x: 0, y: 0 }

  if (originOrEvent && typeof originOrEvent === 'object') {
    const { clientX, clientY, currentTarget, x, y } = originOrEvent

    // Mouse / pointer click coordinates
    if (typeof clientX === 'number' && typeof clientY === 'number' && (clientX !== 0 || clientY !== 0)) {
      return { x: clientX, y: clientY }
    }

    // Keyboard activation (Enter / Space) on toggle button -> use button center
    if (currentTarget && typeof currentTarget.getBoundingClientRect === 'function') {
      const rect = currentTarget.getBoundingClientRect()
      if (rect.width > 0 || rect.height > 0) {
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        }
      }
    }

    // Explicit { x, y } coordinates
    if (typeof x === 'number' && typeof y === 'number') {
      return { x, y }
    }
  }

  return { x: window.innerWidth - 40, y: 40 }
}

function spawnFallbackWave(x, y, maxRadius) {
  if (typeof document === 'undefined' || !document.body) return

  const host = document.createElement('div')
  host.className = 'theme-wave-fallback-host'
  host.setAttribute('aria-hidden', 'true')

  const ring = document.createElement('span')
  ring.className = 'theme-wave-fallback'
  ring.style.setProperty('--wave-x', `${x}px`)
  ring.style.setProperty('--wave-y', `${y}px`)
  ring.style.setProperty('--wave-size', `${Math.ceil(maxRadius * 2)}px`)

  host.appendChild(ring)
  document.body.appendChild(host)

  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    host.remove()
  }

  ring.addEventListener('animationend', cleanup, { once: true })
  window.setTimeout(cleanup, WAVE_DURATION_MS + 100)
}

export function ThemeProvider({ children }) {
  const [storedTheme, setStoredTheme] = useState(() => readStoredTheme())
  const [systemDark, setSystemDark] = useState(() => getSystemPrefersDark())
  const transitionIdRef = useRef(0)

  const theme = storedTheme ?? (systemDark ? 'dark' : 'light')
  const isDark = theme === 'dark'

  useEffect(() => {
    applyThemeToDOM(theme, storedTheme)
  }, [theme, storedTheme])

  // Follow OS scheme changes when no manual override is stored
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = (e) => setSystemDark(e.matches)
    media.addEventListener('change', onMediaChange)
    return () => media.removeEventListener('change', onMediaChange)
  }, [])

  // Keep multiple tabs synchronized
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'theme') {
        setStoredTheme(e.newValue === 'dark' || e.newValue === 'light' ? e.newValue : null)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setTheme = useCallback((nextTheme, originOrEvent) => {
    const next = nextTheme === 'dark' ? 'dark' : 'light'

    // Persist preference immediately regardless of animation path
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore write failures; theme still applies in memory & DOM
    }

    const commitTheme = () => {
      setStoredTheme(next)
      applyThemeToDOM(next, next)
    }

    // Honor prefers-reduced-motion: switch cleanly without wave animation
    if (prefersReducedMotion() || typeof window === 'undefined') {
      commitTheme()
      return
    }

    const { x, y } = resolveWaveOrigin(originOrEvent)
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const supportsViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      typeof document.documentElement?.animate === 'function'

    if (!supportsViewTransition) {
      commitTheme()
      spawnFallbackWave(x, y, maxRadius)
      return
    }

    const transitionId = ++transitionIdRef.current
    const root = document.documentElement
    root.classList.add('theme-transitioning')

    let transition
    try {
      transition = document.startViewTransition(() => {
        flushSync(() => {
          commitTheme()
        })
      })
    } catch {
      root.classList.remove('theme-transitioning')
      commitTheme()
      return
    }

    transition.ready
      .then(() => {
        if (transitionIdRef.current !== transitionId) return
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: WAVE_DURATION_MS,
            easing: WAVE_EASING,
            pseudoElement: '::view-transition-new(root)',
            fill: 'both',
          }
        )
      })
      .catch(() => {
        // Ignore AbortError when toggling rapidly
      })

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (transitionIdRef.current === transitionId) {
          root.classList.remove('theme-transitioning')
        }
      })
  }, [])

  const toggleTheme = useCallback(
    (originOrEvent) => {
      const next = isDark ? 'light' : 'dark'
      setTheme(next, originOrEvent)
    },
    [isDark, setTheme]
  )

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

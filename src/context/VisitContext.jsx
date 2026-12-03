import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  fetchPortfolioVisits,
  readCounterVisibility,
  writeCounterVisibility,
} from '../lib/visits'

const VisitContext = createContext(null)

export function VisitProvider({ children }) {
  const [visible, setVisible] = useState(() => readCounterVisibility())
  const [count, setCount] = useState(null)
  const [source, setSource] = useState('live')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    const load = async () => {
      try {
        const result = await fetchPortfolioVisits(controller.signal)
        if (!active) return
        setCount(result.count)
        setSource(result.source)
      } catch {
        // Ignore abort errors on unmount
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const toggleVisible = useCallback(() => {
    setVisible((prev) => {
      const next = !prev
      writeCounterVisibility(next)
      return next
    })
  }, [])

  return (
    <VisitContext.Provider value={{ count, source, loading, visible, toggleVisible }}>
      {children}
    </VisitContext.Provider>
  )
}

export function useVisits() {
  const ctx = useContext(VisitContext)
  if (!ctx) {
    throw new Error('useVisits must be used within a VisitProvider')
  }
  return ctx
}

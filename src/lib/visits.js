/**
 * Portfolio Visitor Counter Client & Storage Helpers
 *
 * - Counts once per browser session (via sessionStorage) so refreshing doesn't inflate visits.
 * - Uses Vercel's /api/visits serverless endpoint in production, with a direct fallback
 *   to the live persistent counter when running static Vite dev/preview locally,
 *   and a safe offline local fallback so it never throws errors.
 */

const SESSION_COUNTED_KEY = 'portfolio_visit_counted_v1'
const LOCAL_COUNT_KEY = 'portfolio_visits_local_v1'
const VISIBILITY_KEY = 'portfolio_visits_visible_v1'
const ABACUS_NAMESPACE = 'prinnsipeeeee-personal-portfolio'
const ABACUS_KEY = 'visits'

export function formatVisitCount(value) {
  if (value === null || value === undefined || value === '') return '—'
  const num = Number(value)
  if (!Number.isFinite(num) || num < 0) return '—'
  return Math.floor(num).toLocaleString('en-US')
}

export function readCounterVisibility() {
  try {
    const saved = localStorage.getItem(VISIBILITY_KEY)
    if (saved === 'false') return false
    if (saved === 'true') return true
  } catch {
    // Storage blocked
  }
  return true
}

export function writeCounterVisibility(visible) {
  try {
    localStorage.setItem(VISIBILITY_KEY, visible ? 'true' : 'false')
  } catch {
    // Ignore storage write errors
  }
}

function hasCountedThisSession() {
  try {
    return sessionStorage.getItem(SESSION_COUNTED_KEY) === '1'
  } catch {
    return false
  }
}

function markCountedThisSession() {
  try {
    sessionStorage.setItem(SESSION_COUNTED_KEY, '1')
  } catch {
    // Ignore storage errors
  }
}

function readLocalFallbackCount(shouldIncrement) {
  try {
    const raw = parseInt(localStorage.getItem(LOCAL_COUNT_KEY) || '0', 10)
    const base = Number.isFinite(raw) && raw > 0 ? raw : 0
    const next = shouldIncrement ? base + 1 : Math.max(1, base)
    localStorage.setItem(LOCAL_COUNT_KEY, String(next))
    return next
  } catch {
    return 1
  }
}

function saveLocalMirrorCount(count) {
  try {
    if (Number.isFinite(count) && count >= 0) {
      localStorage.setItem(LOCAL_COUNT_KEY, String(Math.floor(count)))
    }
  } catch {
    // Ignore storage errors
  }
}

async function tryVercelApi(shouldIncrement, signal) {
  const res = await fetch('/api/visits', {
    method: shouldIncrement ? 'POST' : 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })
  const contentType = res.headers.get('content-type') || ''
  if (!res.ok || !contentType.includes('application/json')) {
    return null
  }
  const data = await res.json()
  if (typeof data?.count !== 'number' || !Number.isFinite(data.count)) {
    return null
  }
  return { count: data.count, source: data.source || 'live' }
}

async function tryDirectAbacus(shouldIncrement, signal) {
  const action = shouldIncrement ? 'hit' : 'get'
  const url = `https://abacus.jasoncameron.dev/${action}/${ABACUS_NAMESPACE}/${ABACUS_KEY}`
  const res = await fetch(url, { signal })
  if (res.status === 404 && !shouldIncrement) {
    return { count: 1, source: 'live' }
  }
  if (!res.ok) return null
  const data = await res.json()
  if (typeof data?.value !== 'number' || !Number.isFinite(data.value)) {
    return null
  }
  return { count: data.value, source: 'live' }
}

export async function fetchPortfolioVisits(signal) {
  const alreadyCounted = hasCountedThisSession()
  const shouldIncrement = !alreadyCounted

  // 1. Try Vercel Serverless Function (/api/visits) first
  try {
    const vercelRes = await tryVercelApi(shouldIncrement, signal)
    if (vercelRes) {
      markCountedThisSession()
      saveLocalMirrorCount(vercelRes.count)
      return vercelRes
    }
  } catch (err) {
    if (err?.name === 'AbortError') throw err
  }

  // 2. Fallback to direct persistent counter API (useful on local vite dev / static preview)
  try {
    const directRes = await tryDirectAbacus(shouldIncrement, signal)
    if (directRes) {
      markCountedThisSession()
      saveLocalMirrorCount(directRes.count)
      return directRes
    }
  } catch (err) {
    if (err?.name === 'AbortError') throw err
  }

  // 3. Offline / blocked safe local fallback
  markCountedThisSession()
  return {
    count: readLocalFallbackCount(shouldIncrement),
    source: 'local',
  }
}

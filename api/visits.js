/**
 * Vercel Serverless Function: /api/visits
 *
 * Counts portfolio visits persistently on Vercel:
 * 1. Automatically uses Vercel KV / Upstash Redis if env vars are configured
 *    (KV_REST_API_URL + KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN).
 * 2. Otherwise works out-of-the-box with zero config via Abacus counter API.
 *
 * Methods:
 * - GET  /api/visits -> returns current visit count without incrementing
 * - POST /api/visits -> increments visit count by 1 and returns updated count
 */

const NAMESPACE = 'prinnsipeeeee-personal-portfolio'
const COUNTER_KEY = 'visits'

async function handleRedisCounter(url, token, shouldIncrement) {
  const base = url.replace(/\/+$/, '')
  const cmd = shouldIncrement ? `incr/${NAMESPACE}:${COUNTER_KEY}` : `get/${NAMESPACE}:${COUNTER_KEY}`
  const res = await fetch(`${base}/${cmd}`, {
    method: shouldIncrement ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    throw new Error(`Redis REST HTTP ${res.status}`)
  }
  const data = await res.json()
  const count = Number(data?.result ?? 0)
  return { count: Number.isFinite(count) ? count : 0, source: 'kv' }
}

async function handleAbacusCounter(shouldIncrement) {
  const action = shouldIncrement ? 'hit' : 'get'
  const endpoint = `https://abacus.jasoncameron.dev/${action}/${NAMESPACE}/${COUNTER_KEY}`
  const res = await fetch(endpoint)

  // If key has never been created yet on GET, initialize cleanly at 0
  if (res.status === 404 && !shouldIncrement) {
    return { count: 0, source: 'live' }
  }
  if (!res.ok) {
    throw new Error(`Counter upstream HTTP ${res.status}`)
  }
  const data = await res.json()
  const count = Number(data?.value ?? 0)
  return { count: Number.isFinite(count) ? count : 0, source: 'live' }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  res.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const shouldIncrement = req.method === 'POST'
  const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

  try {
    const result =
      redisUrl && redisToken
        ? await handleRedisCounter(redisUrl, redisToken, shouldIncrement)
        : await handleAbacusCounter(shouldIncrement)

    return res.status(200).json(result)
  } catch {
    return res.status(503).json({ error: 'Visitor counter temporarily unavailable' })
  }
}

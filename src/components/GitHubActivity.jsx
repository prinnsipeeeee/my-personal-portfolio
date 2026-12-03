import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, FolderGit2, GitCommitHorizontal, RefreshCw } from 'lucide-react'
import {
  githubConfig,
  buildSampleContributions,
  samplePushes,
  sampleRepos,
  sampleProfile,
} from '../data/github'
import {
  calculateCurrentStreak,
  calculateLongestStreak,
  calculateTotalContributions,
  groupContributionsByWeeks,
  formatContributionDate,
  formatRelativeTime,
  fetchContributions,
  fetchRecentPushes,
  fetchRecentRepos,
  fetchGitHubProfile,
  buildActivityFeed,
  readGitHubCache,
  writeGitHubCache,
  clearGitHubCache,
} from '../lib/github'
import Section from './Section'
import Reveal from './Reveal'

const LEVEL_OPACITY = [0.06, 0.24, 0.48, 0.74, 1]

export default function GitHubActivity() {
  const [status, setStatus] = useState('loading') // 'loading' | 'success' | 'empty' | 'fallback'
  const [refreshing, setRefreshing] = useState(false)
  const [fallbackReason, setFallbackReason] = useState('')
  const [contributions, setContributions] = useState([])
  const [pushes, setPushes] = useState([])
  const [repos, setRepos] = useState([])
  const [profile, setProfile] = useState(null)
  const [hoveredCell, setHoveredCell] = useState(null)
  const abortRef = useRef(null)

  const loadGitHub = useCallback(async ({ forceRefresh = false } = {}) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    const { username, cacheTtlMs, maxPushes, maxRepos } = githubConfig

    if (forceRefresh) {
      clearGitHubCache(username)
      setRefreshing(true)
    } else {
      const cached = readGitHubCache(username, cacheTtlMs)
      if (cached) {
        setContributions(cached.contributions || [])
        setPushes(cached.pushes || [])
        setRepos(cached.repos || [])
        setProfile(cached.profile || null)
        setStatus(
          cached.contributions?.length || cached.pushes?.length ? 'success' : 'empty'
        )
        return
      }
    }

    try {
      const [contribsResult, pushesResult, reposResult, profileResult] = await Promise.allSettled([
        fetchContributions(username, controller.signal),
        fetchRecentPushes(username, maxPushes, controller.signal),
        fetchRecentRepos(username, maxRepos, controller.signal),
        fetchGitHubProfile(username, controller.signal),
      ])

      if (controller.signal.aborted) return

      const contribsOk = contribsResult.status === 'fulfilled'
      const pushesOk = pushesResult.status === 'fulfilled'

      if (!contribsOk && !pushesOk) {
        const isRateLimit =
          contribsResult.reason?.status === 403 ||
          contribsResult.reason?.status === 429 ||
          pushesResult.reason?.status === 403 ||
          pushesResult.reason?.status === 429

        setFallbackReason(
          isRateLimit
            ? 'GitHub API rate limit reached — displaying sample data.'
            : 'Unable to load live GitHub activity — displaying sample data.'
        )
        setContributions(buildSampleContributions())
        setPushes(samplePushes)
        setRepos(sampleRepos)
        setProfile(sampleProfile)
        setStatus('fallback')
        return
      }

      const nextContribs = contribsOk ? contribsResult.value : []
      const rawEventsPushes = pushesOk ? pushesResult.value : []
      const nextRepos = reposResult.status === 'fulfilled' ? reposResult.value : []
      const nextProfile = profileResult.status === 'fulfilled' ? profileResult.value : null
      const nextPushes = buildActivityFeed(rawEventsPushes, nextRepos, maxPushes)

      if (nextContribs.length === 0 && nextPushes.length === 0) {
        setContributions([])
        setPushes([])
        setRepos([])
        setProfile(nextProfile)
        setStatus('empty')
        return
      }

      const payload = {
        contributions: nextContribs,
        pushes: nextPushes,
        repos: nextRepos,
        profile: nextProfile,
      }
      writeGitHubCache(username, payload)
      setFallbackReason('')
      setContributions(nextContribs)
      setPushes(nextPushes)
      setRepos(nextRepos)
      setProfile(nextProfile)
      setStatus('success')
    } catch {
      if (controller.signal.aborted) return
      setFallbackReason('Unable to load live GitHub activity — displaying sample data.')
      setContributions(buildSampleContributions())
      setPushes(samplePushes)
      setRepos(sampleRepos)
      setProfile(sampleProfile)
      setStatus('fallback')
    } finally {
      if (!controller.signal.aborted) {
        setRefreshing(false)
      }
    }
  }, [])

  useEffect(() => {
    loadGitHub()
    return () => abortRef.current?.abort()
  }, [loadGitHub])

  const { weeks, monthLabels } = useMemo(
    () => groupContributionsByWeeks(contributions, 52),
    [contributions]
  )
  const totalCount = useMemo(
    () => calculateTotalContributions(contributions),
    [contributions]
  )
  const currentStreak = useMemo(
    () => calculateCurrentStreak(contributions),
    [contributions]
  )
  const longestStreak = useMemo(
    () => calculateLongestStreak(contributions),
    [contributions]
  )

  const cellSize = 11
  const cellGap = 3
  const step = cellSize + cellGap
  const topOffset = 18
  const svgWidth = Math.max(weeks.length * step, 52 * step)
  const svgHeight = topOffset + 7 * step

  const formatTooltipText = (cell) => {
    if (!cell) return 'Hover a square to inspect daily contributions'
    const label = cell.count === 1 ? 'contribution' : 'contributions'
    return `${cell.count} ${label} on ${formatContributionDate(cell.date)}`
  }

  return (
    <Section
      id="github"
      label="github activity"
      heading="Code shipped"
      headingAccent="in the open."
      description="Live 52-week contribution heatmap, streaks, active repositories, and latest updates pulled directly from GitHub."
      texture="grid"
    >
      {/* Top Bar: Summary Metrics, Refresh & GitHub Handle */}
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-y border-line py-5 mb-8">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
              Last 52 weeks
            </span>
            <span
              data-testid="github-total"
              className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums"
            >
              {status === 'loading' ? '—' : totalCount.toLocaleString()}
            </span>
            <span className="ml-1.5 font-mono text-xs text-muted">contributions</span>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
              Current streak
            </span>
            <span
              data-testid="github-streak"
              className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums"
            >
              {status === 'loading' ? '—' : currentStreak}
            </span>
            <span className="ml-1.5 font-mono text-xs text-muted">
              {currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
              Longest streak
            </span>
            <span
              data-testid="github-longest-streak"
              className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums"
            >
              {status === 'loading' ? '—' : longestStreak}
            </span>
            <span className="ml-1.5 font-mono text-xs text-muted">
              {longestStreak === 1 ? 'day' : 'days'}
            </span>
          </div>

          {profile?.publicRepos > 0 && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-subtle">
                Public repos
              </span>
              <span
                data-testid="github-public-repos"
                className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums"
              >
                {profile.publicRepos}
              </span>
              <span className="ml-1.5 font-mono text-xs text-muted">repos</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {status === 'fallback' && (
            <span
              data-testid="github-sample-badge"
              className="border border-line-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink"
            >
              sample data
            </span>
          )}
          <button
            type="button"
            onClick={() => loadGitHub({ forceRefresh: true })}
            disabled={refreshing}
            data-testid="github-refresh"
            aria-label="Refresh live GitHub activity"
            className="interactive-btn inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 border border-line bg-canvas font-mono text-[11px] text-muted hover:text-ink hover:border-line-strong disabled:opacity-50"
          >
            <RefreshCw
              className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{refreshing ? 'Syncing' : 'Refresh'}</span>
          </button>
          <a
            href={githubConfig.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-underline-link inline-flex items-center gap-1.5 pb-0.5 font-mono text-xs text-muted hover:text-ink transition-colors duration-150"
          >
            <span>@{githubConfig.username}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      {/* Fallback Notice Banner (Error / Rate-Limit) */}
      {status === 'fallback' && fallbackReason && (
        <p
          role="status"
          data-testid="github-fallback-notice"
          className="mb-6 border-l-2 border-ink pl-3.5 py-1 font-mono text-xs text-muted"
        >
          {fallbackReason}
        </p>
      )}

      {/* Loading Skeleton */}
      {status === 'loading' && (
        <div data-testid="github-loading" className="space-y-8" aria-busy="true">
          <div className="h-36 w-full border border-line bg-surface animate-pulse" />
          <div className="space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="h-10 w-full border-b border-line bg-surface/60 animate-pulse" />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {status === 'empty' && (
        <div
          data-testid="github-empty"
          className="border border-line p-8 font-mono text-xs text-muted"
        >
          // No public GitHub contributions or pushes found for @{githubConfig.username}.
        </div>
      )}

      {/* Heatmap + Recent Pushes (Success or Fallback Sample Data) */}
      {(status === 'success' || status === 'fallback') && (
        <div className="space-y-12">
          {/* 52-Week Monochrome Contribution Heatmap */}
          {weeks.length > 0 && (
            <Reveal variant="scale" delay={0.06}>
              <figure className="space-y-3">
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="GitHub 52-week contribution heatmap"
                  className="overflow-x-auto pb-2 border border-line bg-canvas p-4 sm:p-5"
                >
                  <svg
                    data-testid="github-heatmap"
                    role="img"
                    aria-label={`GitHub contribution heatmap: ${totalCount} contributions over the last 52 weeks`}
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    width={svgWidth}
                    height={svgHeight}
                    className="block min-w-[700px] w-full h-auto"
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    {/* Month Labels */}
                    {monthLabels.map((m) => (
                      <text
                        key={`${m.label}-${m.weekIndex}`}
                        x={m.weekIndex * step}
                        y={11}
                        fill="var(--subtle)"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {m.label}
                      </text>
                    ))}

                    {/* 52 Columns x 7 Rows */}
                    {weeks.map((week, wIdx) =>
                      week.map((day, dIdx) => {
                        const level = Math.min(4, Math.max(0, day.level ?? 0))
                        return (
                          <rect
                            key={day.date}
                            data-testid="heatmap-cell"
                            data-date={day.date}
                            data-count={day.count}
                            data-level={level}
                            x={wIdx * step}
                            y={topOffset + dIdx * step}
                            width={cellSize}
                            height={cellSize}
                            rx={2}
                            fill="var(--fg)"
                            fillOpacity={LEVEL_OPACITY[level]}
                            stroke={level === 0 ? 'var(--border)' : 'none'}
                            strokeWidth={level === 0 ? 0.75 : 0}
                            onMouseEnter={() => setHoveredCell(day)}
                            className="cursor-crosshair"
                          >
                            <title>{formatTooltipText(day)}</title>
                          </rect>
                        )
                      })
                    )}
                  </svg>
                </div>

                {/* Tooltip Readout + Monochrome Scale Legend */}
                <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-muted">
                  <span data-testid="github-tooltip">
                    {formatTooltipText(hoveredCell)}
                  </span>

                  <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                    <span className="text-subtle">Less</span>
                    {LEVEL_OPACITY.map((opacity, lvl) => (
                      <span
                        key={lvl}
                        className="inline-block w-2.5 h-2.5 rounded-[2px]"
                        style={{
                          backgroundColor: 'var(--fg)',
                          opacity,
                          border: lvl === 0 ? '1px solid var(--border)' : 'none',
                        }}
                      />
                    ))}
                    <span className="text-subtle">More</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          )}

          {/* Recently Updated Repositories Cards */}
          {repos.length > 0 && (
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle mb-4">
                Recently updated repositories
              </h3>
              <div
                data-testid="github-repos"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {repos.slice(0, 6).map((repo, idx) => (
                  <Reveal key={repo.id || repo.name} variant="scale" delay={idx * 0.12}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-card group flex flex-col justify-between h-full border border-line bg-canvas hover:border-line-strong p-4 gap-3"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink truncate">
                            <FolderGit2 className="w-3.5 h-3.5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
                            <span className="truncate">{repo.name}</span>
                          </span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 shrink-0 text-subtle group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                            aria-hidden="true"
                          />
                        </div>
                        {repo.description && (
                          <p className="text-xs text-muted leading-relaxed line-clamp-2">
                            {repo.description}
                          </p>
                        )}
                      </div>
                      <div className="pt-2.5 border-t border-line flex items-center justify-between gap-2 font-mono text-[10px] text-subtle">
                        <span>{repo.language || 'Codebase'}</span>
                        <span>Updated {formatRelativeTime(repo.pushedAt)}</span>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* Recent Public Pushes */}
          <Reveal delay={0.14}>
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle mb-3">
              Recent activity &amp; pushes
            </h3>

            {pushes.length === 0 ? (
              <p className="border-t border-line py-6 font-mono text-xs text-muted">
                // No recent public push events available.
              </p>
            ) : (
              <ul
                data-testid="github-pushes"
                className="border-t border-line divide-y divide-line"
              >
                {pushes.map((push) => (
                  <li key={push.id}>
                    <a
                      href={push.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6 hover:bg-surface/60 px-1 transition-colors duration-150"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                        <GitCommitHorizontal
                          className="w-4 h-4 mt-0.5 sm:mt-0 shrink-0 text-subtle group-hover:text-ink transition-colors"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                          <span className="font-mono text-xs font-medium text-ink shrink-0">
                            {push.repo}
                          </span>
                          <span className="text-sm text-muted truncate">
                            {push.message}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0 font-mono text-[11px] text-subtle">
                        <span>{formatRelativeTime(push.createdAt)}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-subtle group-hover:text-ink transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      )}
    </Section>
  )
}

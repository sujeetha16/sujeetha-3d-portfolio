import { useEffect, useState } from 'react'
import { SOCIALS } from '../../config/site.config'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Tag from '../ui/Tag'
import Button from '../ui/Button'
import { IconGitHub, IconExternal } from '../ui/Icons'

const CACHE_KEY = 'sujeetha-gh-repos-v1'
const MAX_REPOS = 6

/** GitHub language → dot color (subset; unknown languages get neutral). */
const LANG_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  'C++': '#f34b7d',
  R: '#198CE7',
  SQL: '#e38c00',
  Java: '#b07219',
  TypeScript: '#3178c6',
  Jupyter: '#DA5B0B',
  'Jupyter Notebook': '#DA5B0B',
}

function RepoCard({ repo }) {
  return (
    <article className="glass group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-sm font-semibold text-white transition-colors group-hover:text-accent-bright">
          {repo.name}
        </h3>
        <IconGitHub size={16} className="mt-0.5 shrink-0 text-slate-500 transition-colors group-hover:text-accent-bright" />
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-mist">
        {repo.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ background: LANG_COLORS[repo.language] || '#8fb7ff' }}
            />
            {repo.language}
          </span>
        )}
        {repo.topics.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-line pt-4">
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest2 text-accent-bright transition-colors hover:text-white"
        >
          <IconGitHub size={13} /> Repository
        </a>
        {repo.homepage && (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest2 text-slate-400 transition-colors hover:text-white"
          >
            <IconExternal size={13} /> Live
          </a>
        )}
      </div>
    </article>
  )
}

function RepoSkeleton() {
  return (
    <div className="glass rounded-2xl p-6" aria-hidden="true">
      <div className="skeleton h-4 w-2/3 rounded" />
      <div className="skeleton mt-4 h-3 w-full rounded" />
      <div className="skeleton mt-2 h-3 w-5/6 rounded" />
      <div className="skeleton mt-6 h-5 w-1/3 rounded-full" />
    </div>
  )
}

/**
 * GITHUB — live repositories fetched from the public GitHub API.
 * Real data only: no fake repos, no fake metrics. Cached per session.
 */
export default function GithubSection() {
  const [status, setStatus] = useState('loading') // loading | done | error
  const [repos, setRepos] = useState([])

  useEffect(() => {
    let cancelled = false

    // Session cache first
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Array.isArray(parsed) && parsed.length) {
          setRepos(parsed)
          setStatus('done')
          return undefined
        }
      }
    } catch {
      /* ignore corrupt cache */
    }

    fetch(
      `https://api.github.com/users/${SOCIALS.githubUsername}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: 'application/vnd.github+json' } }
    )
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub API ${r.status}`)
        return r.json()
      })
      .then((list) => {
        if (cancelled) return
        const cleaned = list
          .filter((r) => !r.fork)
          .map((r) => ({
            name: r.name,
            description: r.description || 'No description provided yet.',
            language: r.language,
            topics: (r.topics || []).slice(0, 3),
            url: r.html_url,
            homepage: r.homepage && /^https?:\/\//.test(r.homepage) ? r.homepage : null,
            stars: r.stargazers_count,
            pushed: r.pushed_at,
          }))
        // Most recently pushed first; description-bearing repos prioritized
        cleaned.sort((a, b) => {
          const da = a.description !== 'No description provided yet.' ? 1 : 0
          const db = b.description !== 'No description provided yet.' ? 1 : 0
          if (da !== db) return db - da
          return new Date(b.pushed) - new Date(a.pushed)
        })
        const top = cleaned.slice(0, MAX_REPOS)
        setRepos(top)
        setStatus(top.length ? 'done' : 'empty')
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(top))
        } catch {
          /* storage unavailable */
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="relative z-10 py-28 md:py-36" aria-label="GitHub repositories">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="GitHub"
          title="OPEN SOURCE. OPEN MIND."
          lede="Live from my GitHub profile — real repositories, real code, updated as I build."
          align="center"
        />

        {status === 'loading' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <RepoSkeleton key={i} />
            ))}
          </div>
        )}

        {status === 'done' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <Reveal key={repo.name} delay={0.06 * i}>
                <RepoCard repo={repo} />
              </Reveal>
            ))}
          </div>
        )}

        {status === 'empty' && (
          <Reveal className="mx-auto max-w-lg text-center">
            <p className="text-mist">
              Public repositories will appear here as they are published.
            </p>
          </Reveal>
        )}

        {status === 'error' && (
          <Reveal className="mx-auto max-w-lg text-center">
            <p className="text-mist">
              Repositories couldn’t be loaded right now — the GitHub API may be
              rate-limiting this network.
            </p>
          </Reveal>
        )}

        <Reveal delay={0.2} className="mt-12 text-center">
          <Button href={SOCIALS.github} variant="outline" external>
            <IconGitHub size={16} />
            View Full Profile
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
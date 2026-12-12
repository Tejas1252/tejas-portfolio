import { useEffect, useState } from 'react'
import type { Project } from './data'

// Any public, non-fork repo owned by GITHUB_USER that carries the PORTFOLIO_TOPIC
// topic is shown in the Projects section automatically — no code change needed.
const GITHUB_USER = 'Tejas1252'
const PORTFOLIO_TOPIC = 'portfolio'
const CACHE_KEY = 'gh-portfolio-projects-v1'
const CACHE_TTL_MS = 60 * 60 * 1000 // stay well inside GitHub's unauthenticated rate limit

type GhRepo = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics?: string[]
  fork: boolean
  archived: boolean
  pushed_at: string
}

const prettify = (repo: string) =>
  repo
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

function toProject(r: GhRepo): Project {
  const extraTopics = (r.topics ?? [])
    .filter((t) => t !== PORTFOLIO_TOPIC)
    .map(prettify)
  const tech = [...new Set([r.language, ...extraTopics].filter((t): t is string => !!t))]
  return {
    name: prettify(r.name),
    blurb: r.description ?? 'A project from my GitHub.',
    points: [],
    tech,
    live: r.homepage || undefined,
    github: r.html_url,
    // GitHub auto-generates a preview card for every repo (or uses its social preview, if set).
    image: `https://opengraph.githubassets.com/1/${GITHUB_USER}/${r.name}`,
    imageAlt: `Preview of the ${r.name} GitHub repository`,
  }
}

async function load(): Promise<Project[]> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null')
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.projects
  } catch {
    /* ignore corrupt cache */
  }

  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  const repos: GhRepo[] = await res.json()
  const projects = repos
    .filter((r) => !r.fork && !r.archived && r.topics?.includes(PORTFOLIO_TOPIC))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .map(toProject)

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), projects }))
  } catch {
    /* storage unavailable */
  }
  return projects
}

/** Curated projects first, then any newly tagged GitHub repos not already listed. */
export function useProjects(curated: Project[]): Project[] {
  const [auto, setAuto] = useState<Project[]>([])

  useEffect(() => {
    let cancelled = false
    load()
      .then((p) => !cancelled && setAuto(p))
      .catch(() => {
        /* offline / rate-limited: just show the curated list */
      })
    return () => {
      cancelled = true
    }
  }, [])

  const known = new Set(curated.map((p) => p.github?.toLowerCase()).filter(Boolean))
  return [...curated, ...auto.filter((p) => !known.has(p.github?.toLowerCase()))]
}

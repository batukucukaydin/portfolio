#!/usr/bin/env node
/**
 * Pulls project metadata from GitHub.
 *
 * The site uses curated editorial copy and custom icon artwork, but repository
 * URL, stars and last update are refreshed from GitHub. Generated output is
 * committed so the site still builds offline (or when GitHub rate-limits us).
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OWNER = 'batukucukaydin'
const API = 'https://api.github.com'
const OUT_JSON = path.join(ROOT, 'lib', 'projects.generated.json')

const TOKEN = process.env.GITHUB_TOKEN
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'batuhan-portfolio-sync',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

const PROJECTS = [
  {
    id: 'race-energy-orchestrator',
    repo: 'race-energy-orchestrator',
    index: '001',
    kicker: 'Predictive hybrid energy management',
    titleLines: ['Race Energy', 'Orchestrator'],
    summary:
      'A predictive energy strategy and clipping analysis system for hybrid race cars — simulation, telemetry and lap-by-lap strategy in one pipeline.',
    stack: ['Python', 'FastAPI', 'FastF1', 'NumPy', 'pandas', 'Plotly'],
    caption: '001_Race Energy Orchestrator',
    layout: 'stacked',
    aspect: 'aspect-[4/3] sm:aspect-[21/9] max-h-[560px]',
    visual: 'race',
  },
  {
    id: 'relay',
    repo: 'relay',
    private: false,
    href: 'https://github.com/batukucukaydin/relay',
    updatedAt: '2026-12-02T19:18:48.000Z',
    stars: 0,
    index: '002',
    kicker: 'Evidence-verified repository intelligence',
    titleLines: ['Relay'],
    summary:
      'An evidence-verified repository intelligence app that turns bounded GitHub activity into auditable engineering reports through a typed LangGraph workflow.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini', 'React'],
    caption: '002_Relay',
    layout: 'media-left',
    aspect: 'aspect-[4/5] max-h-[560px]',
    visual: 'relay',
  },
  {
    id: 'localdeck',
    repo: 'LocalDesk',
    index: '003',
    kicker: 'Local-first developer tooling',
    titleLines: ['LocalDeck'],
    summary:
      'A desktop app that maps everything running on localhost — ports, processes, projects and Docker containers, discovered in one sweep.',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript', 'Docker'],
    caption: '003_LocalDeck',
    layout: 'media-right',
    aspect: 'aspect-[4/3] sm:aspect-[16/10]',
    visual: 'localdeck',
  },
]

async function readPrevious() {
  try {
    return JSON.parse(await readFile(OUT_JSON, 'utf8'))
  } catch {
    return { projects: [] }
  }
}

async function github(pathname) {
  const response = await fetch(`${API}${pathname}`, { headers })
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${pathname}`)
  }
  return response.json()
}

async function main() {
  const previous = await readPrevious()
  const previousProjects = new Map(
    (previous.projects ?? []).map((project) => [project.id, project]),
  )
  const projects = []

  for (const config of PROJECTS) {
    const previousProject = previousProjects.get(config.id) ?? {}
    let metadata = null

    if (!config.private) {
      try {
        metadata = await github(`/repos/${OWNER}/${config.repo}`)
      } catch (error) {
        console.warn(
          `[github] metadata unavailable for ${config.repo}: ${error.message}`,
        )
      }
    }

    projects.push({
      id: config.id,
      repo: config.repo,
      index: config.index,
      kicker: config.kicker,
      titleLines: config.titleLines,
      summary:
        config.summary || metadata?.description || previousProject.summary || '',
      stack: config.stack,
      caption: config.caption,
      href:
        metadata?.html_url ||
        config.href ||
        previousProject.href ||
        `https://github.com/${OWNER}/${config.repo}`,
      visual: config.visual,
      layout: config.layout,
      aspect: config.aspect,
      private: Boolean(config.private),
      stars:
        metadata?.stargazers_count ??
        config.stars ??
        previousProject.stars ??
        0,
      updatedAt:
        metadata?.pushed_at ??
        metadata?.updated_at ??
        config.updatedAt ??
        previousProject.updatedAt ??
        '',
    })
  }

  await writeFile(
    OUT_JSON,
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        source: `https://github.com/${OWNER}`,
        projects,
      },
      null,
      2,
    )}\n`,
  )

  console.log(`[github] synced ${projects.length} projects`)
}

main().catch((error) => {
  console.error(
    `[github] sync failed, keeping the committed data: ${error.message}`,
  )
  // Never fail a build because GitHub is temporarily unavailable.
  process.exitCode = 0
})

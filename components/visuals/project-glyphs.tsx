'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { Project } from '@/lib/site'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const MONO = 'var(--font-geist-mono)'
const PAPER = 'rgba(239,239,237,'
const RED = '#e10600'

function formatRev(value: string) {
  if (!value) return '—'
  return value.slice(0, 7).replace('-', '.')
}

function polar(cx: number, cy: number, radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const
}

function arcPath(
  cx: number,
  cy: number,
  radius: number,
  start: number,
  end: number,
) {
  const [sx, sy] = polar(cx, cy, radius, start)
  const [ex, ey] = polar(cx, cy, radius, end)
  const largeArc = end - start > 180 ? 1 : 0
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`
}

function draw(reduce: boolean | null, delay = 0) {
  if (reduce) return {}
  return {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: '-8% 0px' },
    transition: { duration: 1.5, delay, ease: EASE },
  }
}

function Frame({
  project,
  children,
  className,
}: {
  project: Project
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'absolute inset-0 overflow-hidden bg-[#0c0c0c] text-paper',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(225,6,0,0.10),transparent_48%)]" />
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 11 }).map((_, index) => (
          <line
            key={`v-${index}`}
            x1={`${((index + 1) / 12) * 100}%`}
            y1="0"
            x2={`${((index + 1) / 12) * 100}%`}
            y2="100%"
            stroke={`${PAPER}0.055)`}
            strokeDasharray="2 7"
          />
        ))}
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke={`${PAPER}0.04)`}
          strokeDasharray="2 7"
        />
      </svg>

      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.16em] text-paper/55 md:inset-x-5 md:top-5 md:text-[9px]">
        <span className="flex shrink-0 items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-accent" />
          FIG. {project.index}
        </span>
        <span className="max-w-[58%] truncate text-right">
          SRC / {project.repo}
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.16em] text-paper/55 md:inset-x-5 md:bottom-5 md:text-[9px]">
        <span className="max-w-[60%] truncate">REF. {project.kicker}</span>
        <span className="shrink-0">REV. {formatRev(project.updatedAt)}</span>
      </div>

      <div className="absolute inset-x-0 inset-y-10 flex items-center justify-center md:inset-y-12">
        {children}
      </div>
    </div>
  )
}

export function RaceGlyph({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const ticks = Array.from({ length: 41 }, (_, index) => {
    const angle = 150 + (index / 40) * 240
    const major = index % 5 === 0
    const [x1, y1] = polar(260, 280, major ? 140 : 146, angle)
    const [x2, y2] = polar(260, 280, major ? 155 : 151, angle)
    return { x1, y1, x2, y2, major }
  })

  const speed =
    'M 480 338 C 515 338 520 238 558 238 S 602 360 640 360 S 682 184 722 184 S 764 332 804 332 S 846 258 886 258 S 922 338 958 338'
  const deploy =
    'M 480 382 C 566 382 612 300 704 300 S 842 382 958 382'
  const clip = 'M 480 278 H 958'

  return (
    <Frame project={project}>
      <svg
        viewBox="0 0 1000 540"
        className="h-[90%] w-[95%]"
        fill="none"
        aria-hidden
      >
        <circle
          cx="260"
          cy="280"
          r="170"
          stroke={`${PAPER}0.10)`}
          strokeDasharray="2 9"
        />
        {ticks.map((tick, index) => (
          <line
            key={`tick-${index}`}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={
              tick.major ? `${PAPER}0.42)` : `${PAPER}0.16)`
            }
            strokeWidth={tick.major ? 1.5 : 1}
          />
        ))}
        <path
          d={arcPath(260, 280, 145, 150, 390)}
          stroke={`${PAPER}0.10)`}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <motion.path
          d={arcPath(260, 280, 145, 150, 345)}
          stroke={RED}
          strokeWidth="3"
          strokeLinecap="round"
          {...draw(reduce)}
        />
        <line
          x1="260"
          y1="280"
          x2={polar(260, 280, 106, 302)[0]}
          y2={polar(260, 280, 106, 302)[1]}
          stroke={`${PAPER}0.85)`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="260" cy="280" r="6" fill={RED} />
        <circle cx="260" cy="280" r="15" stroke={`${PAPER}0.20)`} />
        <text
          x="260"
          y="338"
          textAnchor="middle"
          fill={`${PAPER}0.50)`}
          style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.2em' }}
        >
          ERS
        </text>

        <g>
          <line
            x1="480"
            y1="398"
            x2="958"
            y2="398"
            stroke={`${PAPER}0.18)`}
            strokeDasharray="2 6"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={clip}
            stroke={`${PAPER}0.22)`}
            strokeWidth="1.2"
            strokeDasharray="5 6"
            vectorEffect="non-scaling-stroke"
          />
          <motion.path
            d={speed}
            stroke={`${PAPER}0.82)`}
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            {...draw(reduce, 0.15)}
          />
          <motion.path
            d={deploy}
            stroke={RED}
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            {...draw(reduce, 0.35)}
          />
          <line
            x1="742"
            y1="198"
            x2="742"
            y2="398"
            stroke={`${PAPER}0.30)`}
            strokeDasharray="2 5"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="742" cy="252" r="3.5" fill={RED} />
          <g className="hidden sm:block">
            <text
              x="480"
              y="434"
              fill={`${PAPER}0.50)`}
              style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.16em' }}
            >
              SPEED
            </text>
            <text
              x="632"
              y="434"
              fill="rgba(225,6,0,0.85)"
              style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.16em' }}
            >
              DEPLOY
            </text>
            <text
              x="788"
              y="434"
              fill={`${PAPER}0.50)`}
              style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.16em' }}
            >
              CLIP
            </text>
          </g>
        </g>
      </svg>
    </Frame>
  )
}

export function LocalDeckGlyph({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const nodes = [
    { y: 148, port: ':3000', label: 'WEB', active: false },
    { y: 258, port: ':5173', label: 'DEV', active: true },
    { y: 368, port: ':5432', label: 'DB', active: false },
  ]

  return (
    <Frame project={project}>
      <svg
        viewBox="0 0 760 520"
        className="h-[84%] w-[92%]"
        fill="none"
        aria-hidden
      >
        <rect
          x="64"
          y="132"
          width="258"
          height="256"
          rx="18"
          stroke={`${PAPER}0.26)`}
        />
        <line
          x1="64"
          y1="178"
          x2="322"
          y2="178"
          stroke={`${PAPER}0.14)`}
        />
        <circle cx="88" cy="155" r="3.5" fill={`${PAPER}0.20)`} />
        <circle cx="102" cy="155" r="3.5" fill={`${PAPER}0.20)`} />
        <circle cx="116" cy="155" r="3.5" fill={`${PAPER}0.20)`} />
        <text
          x="96"
          y="278"
          fill={`${PAPER}0.82)`}
          style={{ fontFamily: MONO, fontSize: 64, letterSpacing: '-0.08em' }}
        >
          &gt;_
        </text>
        <line
          x1="96"
          y1="316"
          x2="236"
          y2="316"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="2 6"
        />
        <text
          x="96"
          y="354"
          fill={`${PAPER}0.38)`}
          style={{ fontFamily: MONO, fontSize: 9, letterSpacing: '0.16em' }}
        >
          LOCALHOST / SCAN
        </text>

        {nodes.map((node, index) => {
          const start = [322, 260] as const
          const end = [462, node.y + 36] as const
          const path = `M ${start[0]} ${start[1]} C 392 260 392 ${end[1]} ${end[0]} ${end[1]}`
          return (
            <g key={node.port}>
              <motion.path
                d={path}
                stroke={node.active ? 'rgba(225,6,0,0.80)' : `${PAPER}0.18)`}
                strokeWidth={node.active ? 1.6 : 1}
                strokeDasharray="3 5"
                {...draw(reduce, 0.1 + index * 0.12)}
              />
              <rect
                x="462"
                y={node.y}
                width="236"
                height="72"
                rx="12"
                stroke={node.active ? RED : `${PAPER}0.22)`}
              />
              <circle
                cx="486"
                cy={node.y + 36}
                r="4"
                fill={node.active ? RED : `${PAPER}0.30)`}
              />
              <text
                x="504"
                y={node.y + 32}
                fill={node.active ? `${PAPER}0.90)` : `${PAPER}0.62)`}
                style={{ fontFamily: MONO, fontSize: 15, letterSpacing: '0.08em' }}
              >
                {node.port}
              </text>
              <text
                x="504"
                y={node.y + 50}
                fill={`${PAPER}0.36)`}
                style={{ fontFamily: MONO, fontSize: 8, letterSpacing: '0.18em' }}
              >
                {node.label}
              </text>
            </g>
          )
        })}

        <line
          x1="392"
          y1="92"
          x2="392"
          y2="432"
          stroke={`${PAPER}0.10)`}
          strokeDasharray="2 7"
        />
      </svg>
    </Frame>
  )
}

export function RelayGlyph({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const nodes = [
    { y: 238, label: 'PLAN', icon: 'plan' },
    { y: 358, label: 'ANALYZE', icon: 'spark' },
    { y: 478, label: 'VERIFY', icon: 'check' },
  ] as const

  return (
    <Frame project={project}>
      <svg
        viewBox="0 0 520 720"
        className="h-[88%] w-[84%]"
        fill="none"
        aria-hidden
      >
        <rect
          x="196"
          y="62"
          width="128"
          height="78"
          rx="14"
          stroke={`${PAPER}0.26)`}
        />
        <text
          x="260"
          y="108"
          textAnchor="middle"
          fill={`${PAPER}0.82)`}
          style={{ fontFamily: MONO, fontSize: 28, letterSpacing: '-0.08em' }}
        >
          &lt;/&gt;
        </text>
        <text
          x="260"
          y="166"
          textAnchor="middle"
          fill={`${PAPER}0.42)`}
          style={{ fontFamily: MONO, fontSize: 8, letterSpacing: '0.18em' }}
        >
          SOURCE
        </text>

        <line
          x1="260"
          y1="146"
          x2="260"
          y2="552"
          stroke={`${PAPER}0.18)`}
          strokeDasharray="3 7"
        />
        <motion.path
          d="M 260 210 V 530"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="4 6"
          {...draw(reduce)}
        />

        {nodes.map((node, index) => (
          <g key={node.label}>
            <circle
              cx="260"
              cy={node.y}
              r="27"
              stroke={index === 2 ? RED : `${PAPER}0.28)`}
            />
            <circle
              cx="260"
              cy={node.y}
              r="18"
              fill="#0c0c0c"
              stroke={index === 2 ? RED : `${PAPER}0.18)`}
            />
            {node.icon === 'plan' ? (
              <g stroke={`${PAPER}0.75)`} strokeWidth="1.2">
                <circle cx="251" cy="232" r="2.5" fill="#0c0c0c" />
                <circle cx="269" cy="244" r="2.5" fill="#0c0c0c" />
                <path d="M253 234 L267 242" />
              </g>
            ) : null}
            {node.icon === 'spark' ? (
              <g stroke={`${PAPER}0.75)`} strokeWidth="1.2" strokeLinecap="round">
                <path d="M260 348 V 368" />
                <path d="M250 358 H 270" />
                <path d="M253 351 L 267 365" />
                <path d="M267 351 L 253 365" />
              </g>
            ) : null}
            {node.icon === 'check' ? (
              <motion.path
                d="M 250 478 L 257 485 L 271 470"
                stroke={RED}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...draw(reduce, 0.4)}
              />
            ) : null}
            <text
              x="306"
              y={node.y + 4}
              fill={`${PAPER}0.62)`}
              style={{ fontFamily: MONO, fontSize: 9, letterSpacing: '0.18em' }}
            >
              {node.label}
            </text>
          </g>
        ))}

        <g>
          <rect
            x="58"
            y="322"
            width="78"
            height="24"
            rx="5"
            stroke={`${PAPER}0.16)`}
          />
          <text
            x="70"
            y="338"
            fill={`${PAPER}0.52)`}
            style={{ fontFamily: MONO, fontSize: 8, letterSpacing: '0.12em' }}
          >
            PR-124
          </text>
          <path
            d="M136 334 H 233"
            stroke={`${PAPER}0.18)`}
            strokeDasharray="2 5"
          />
          <rect
            x="384"
            y="438"
            width="82"
            height="24"
            rx="5"
            stroke={`${PAPER}0.16)`}
          />
          <text
            x="396"
            y="454"
            fill={`${PAPER}0.52)`}
            style={{ fontFamily: MONO, fontSize: 8, letterSpacing: '0.12em' }}
          >
            ISSUE-88
          </text>
          <path
            d="M384 450 H 287"
            stroke={`${PAPER}0.18)`}
            strokeDasharray="2 5"
          />
        </g>

        <rect
          x="150"
          y="552"
          width="220"
          height="108"
          rx="12"
          stroke={`${PAPER}0.28)`}
        />
        <line
          x1="172"
          y1="582"
          x2="348"
          y2="582"
          stroke={`${PAPER}0.16)`}
        />
        <line
          x1="172"
          y1="602"
          x2="310"
          y2="602"
          stroke={`${PAPER}0.16)`}
        />
        <line
          x1="172"
          y1="622"
          x2="330"
          y2="622"
          stroke={`${PAPER}0.16)`}
        />
        <text
          x="172"
          y="646"
          fill={`${PAPER}0.48)`}
          style={{ fontFamily: MONO, fontSize: 8, letterSpacing: '0.14em' }}
        >
          VERIFIED REPORT
        </text>
        <circle cx="342" cy="566" r="12" stroke={RED} />
        <motion.path
          d="M 336 566 L 340 571 L 349 560"
          stroke={RED}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(reduce, 0.55)}
        />
      </svg>
    </Frame>
  )
}

export const PROJECT_GLYPHS = {
  race: RaceGlyph,
  localdeck: LocalDeckGlyph,
  relay: RelayGlyph,
}

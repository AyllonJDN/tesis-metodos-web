import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { relations } from '../../data/research'
import { COL, scores } from '../../data/results'
import { cn, ease } from '../../lib/utils'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const W = 640
const H = 420
const M = { l: 52, r: 16, t: 16, b: 46 }
const X_MIN = 25
const X_MAX = 52

function Scatter({ col, yMin, yMax, yLabel }: { col: number; yMin: number; yMax: number; yLabel: string }) {
  const reduce = useReducedMotion()
  const sx = (v: number) => M.l + ((v - X_MIN) / (X_MAX - X_MIN)) * (W - M.l - M.r)
  const sy = (v: number) => H - M.b - ((v - yMin) / (yMax - yMin)) * (H - M.t - M.b)

  const { dots, line } = useMemo(() => {
    const count = new Map<string, number>()
    const xs: number[] = []
    const ys: number[] = []
    for (const r of scores) {
      const k = `${r[COL.eco]}|${r[col]}`
      count.set(k, (count.get(k) ?? 0) + 1)
      xs.push(r[COL.eco])
      ys.push(r[col])
    }
    const n = xs.length
    const mx = xs.reduce((a, b) => a + b, 0) / n
    const my = ys.reduce((a, b) => a + b, 0) / n
    const b = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0)
    const a = my - b * mx
    const dots = [...count.entries()].map(([k, c]) => {
      const [x, y] = k.split('|').map(Number)
      return { x, y, c }
    })
    return { dots, line: { x1: 27, y1: a + b * 27, x2: 50, y2: a + b * 50 } }
  }, [col])

  const xTicks = [30, 35, 40, 45, 50]
  const step = yMax - yMin > 12 ? 5 : 2
  const yTicks: number[] = []
  for (let t = Math.ceil(yMin / step) * step; t <= yMax; t += step) yTicks.push(t)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Diagrama de dispersión entre ecosistemas emprendedores y ${yLabel}`}>
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={M.l} x2={W - M.r} y1={sy(t)} y2={sy(t)} stroke="#B9E3FF" strokeOpacity="0.1" />
          <text x={M.l - 10} y={sy(t) + 4} textAnchor="end" fontSize="11" fill="#F2F9FF" fillOpacity="0.55">
            {t}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text key={`x${t}`} x={sx(t)} y={H - M.b + 20} textAnchor="middle" fontSize="11" fill="#F2F9FF" fillOpacity="0.55">
          {t}
        </text>
      ))}
      <text x={(M.l + W - M.r) / 2} y={H - 6} textAnchor="middle" fontSize="12" fill="#8fdcff" letterSpacing="1.5">
        ECOSISTEMAS EMPRENDEDORES (puntaje total)
      </text>
      <text transform={`translate(13 ${(M.t + H - M.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fill="#8fdcff" letterSpacing="1.5">
        {yLabel.toUpperCase()}
      </text>
      <motion.line
        key={`l${col}`}
        x1={sx(line.x1)}
        y1={sy(line.y1)}
        x2={sx(line.x2)}
        y2={sy(line.y2)}
        stroke="#38C8FF"
        strokeWidth="2"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.5, ease }}
      />
      {dots.map((d, i) => (
        <motion.circle
          key={`${col}-${d.x}-${d.y}`}
          cx={sx(d.x)}
          cy={sy(d.y)}
          r={4 + (d.c - 1) * 2.2}
          fill="#7fd8ff"
          fillOpacity="0.45"
          stroke="#B9E3FF"
          strokeOpacity="0.9"
          initial={reduce ? false : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: Math.min(i * 0.008, 0.5), ease }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}
    </svg>
  )
}

export function Inferential() {
  const [i, setI] = useState(0)
  const r = relations[i]
  const rho = r.rho.toFixed(3).replace('.', ',')

  return (
    <Section id="inferencial">
      <SectionHeader
        eyebrow="15 · Contraste de hipótesis"
        title="Cinco relaciones, *cinco* correlaciones positivas"
        lead="Cada punto es un estudiante; los círculos más grandes agrupan a varios con el mismo puntaje. Elige una relación para ver su diagrama de dispersión y su línea de tendencia."
      />

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4 lg:order-2">
          <div role="tablist" aria-label="Relación" className="flex list-none flex-col">
            {relations.map((x, k) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={i === k}
                onClick={() => setI(k)}
                className={cn(
                  'group flex cursor-pointer items-center gap-4 border-b border-line py-3 text-left transition-colors',
                  i === k ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                <span
                  className={cn(
                    'flex size-9 flex-none items-center justify-center rounded-full border text-[11px] transition-all duration-500',
                    i === k ? 'border-hot bg-hot text-grape-deep' : 'border-line group-hover:border-hot',
                  )}
                >
                  {x.id === 'general' ? 'HG' : x.id}
                </span>
                <span className="flex-1 font-display text-xl leading-tight">{x.label}</span>
                <span className="font-display text-xl tabular-nums">{x.rho.toFixed(3).replace('.', ',')}</span>
              </button>
            ))}
          </div>

          <motion.div key={r.id} initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.5, ease }} className="mt-10">
            <p className="font-display text-[clamp(4rem,7vw,5.5rem)] leading-none text-accent italic tabular-nums">ρ = {rho}</p>
            <p className="mt-3 text-[12px] tracking-[0.2em] text-eyebrow uppercase">Spearman · p &lt; 0,001 · n = 57</p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{r.caption}</p>
            <p className="mt-4 font-display text-xl italic">
              {r.id === 'general' ? 'Se acepta la hipótesis general' : `Se acepta la hipótesis ${r.id}`}
            </p>
          </motion.div>
        </div>

        <div className="rounded-[2rem] border border-line bg-card p-4 sm:p-8 lg:col-span-8 lg:order-1">
          <Scatter col={r.col} yMin={r.yMin} yMax={r.yMax} yLabel={r.yLabel} />
        </div>
      </div>
    </Section>
  )
}

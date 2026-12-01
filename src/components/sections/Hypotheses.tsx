import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { hypotheses } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const W = 700
const H = 360
const left = { x: 110, y: 180 }
const targets = [0, 1, 2, 3].map((i) => ({ x: 590, y: 40 + i * 93 }))

export function Hypotheses() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState<number | null>(null)
  const { general, specific } = hypotheses
  const shown = sel === null ? general : { label: `${specific[sel].id} · ${specific[sel].dimension}`, text: specific[sel].text, objective: specific[sel].objective, rho: specific[sel].rho }

  return (
    <Section id="hipotesis">
      <SectionHeader
        eyebrow="03 · Objetivos e hipótesis"
        title="Una relación general, *cuatro relaciones* específicas"
        lead="El método deductivo parte de estas hipótesis, derivadas del marco teórico. Toca una dimensión para leer su hipótesis y ver cómo resultó el contraste."
      />

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto aspect-[700/360] w-full max-w-[700px] lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            {targets.map((t, i) => (
              <motion.path
                key={i}
                d={`M ${left.x} ${left.y} C ${left.x + 190} ${left.y}, ${t.x - 190} ${t.y}, ${t.x} ${t.y}`}
                fill="none"
                stroke="#38C8FF"
                strokeWidth={sel === i ? 2.2 : 1.1}
                strokeOpacity={sel === null || sel === i ? 0.85 : 0.25}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 1.3, delay: 0.2 + i * 0.15, ease }}
              />
            ))}
          </svg>
          <button
            type="button"
            onClick={() => setSel(null)}
            className="absolute flex size-28 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(56,200,255,0.4),rgba(10,36,99,0.5)_65%,transparent_72%)] p-3 text-center sm:size-36"
            style={{ left: `${(left.x / W) * 100}%`, top: `${(left.y / H) * 100}%` }}
          >
            <span className="font-display text-base leading-tight font-medium italic sm:text-xl">Ecosistemas emprendedores</span>
          </button>
          {specific.map((h, i) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={sel === i}
              className="group absolute flex -translate-y-1/2 cursor-pointer items-center gap-3 text-left"
              style={{ left: `${((targets[i].x - 20) / W) * 100}%`, top: `${(targets[i].y / H) * 100}%` }}
            >
              <span
                className={cn(
                  'flex size-9 flex-none items-center justify-center rounded-full border text-xs transition-all duration-500 sm:size-11 sm:text-sm',
                  sel === i ? 'border-hot bg-hot text-grape-deep' : 'border-line text-peri group-hover:border-hot',
                )}
              >
                {h.id}
              </span>
              <span className={cn('hidden font-display text-sm leading-tight transition-colors sm:inline sm:text-xl', sel === i ? 'text-fg' : 'text-muted')}>
                {h.dimension}
              </span>
            </button>
          ))}
        </div>

        <Reveal className="lg:col-span-5">
          <motion.div key={sel ?? 'g'} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.5, ease }}>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{shown.label}</p>
            <p className="mt-4 font-display text-[1.55rem] leading-snug">{shown.text}</p>
            <p className="mt-8 flex items-baseline gap-4 border-t border-line pt-5">
              <span className="font-display text-5xl leading-none text-accent italic tabular-nums">ρ = {shown.rho.toFixed(3).replace('.', ',')}</span>
              <span className="text-[12px] leading-snug text-muted">p &lt; 0,001 · se acepta la hipótesis</span>
            </p>
            {shown.objective && (
              <>
                <p className="mt-8 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{sel === null ? 'Objetivo general' : 'Objetivo específico'}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{shown.objective}</p>
              </>
            )}
          </motion.div>
        </Reveal>
      </div>
    </Section>
  )
}

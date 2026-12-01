import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { variables } from '../../data/research'
import type { Variable } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const W = 520
const H = 440

function Map({ v, dim, onPick }: { v: Variable; dim: number; onPick: (i: number) => void }) {
  const n = v.dimensions.length
  const pts = v.dimensions.map((_, i) => {
    const a = (-90 + (360 / n) * i + (n === 4 ? 45 : 0)) * (Math.PI / 180)
    return { x: W / 2 + Math.cos(a) * 190, y: H / 2 + Math.sin(a) * 160 }
  })
  return (
    <div className="relative mx-auto aspect-[520/440] w-full max-w-[520px]">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <ellipse cx={W / 2} cy={H / 2} rx="190" ry="160" fill="none" stroke="#B9E3FF" strokeOpacity="0.12" strokeDasharray="2 8" />
        {pts.map((p, i) => (
          <motion.path
            key={i}
            d={`M ${W / 2} ${H / 2} L ${p.x} ${p.y}`}
            stroke="#38C8FF"
            strokeWidth={dim === i ? 2 : 1}
            strokeOpacity={dim === i ? 0.95 : 0.4}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.1 * i, ease }}
          />
        ))}
      </svg>
      <div className="absolute top-1/2 left-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(56,200,255,0.38),rgba(10,36,99,0.5)_65%,transparent_72%)] p-3 text-center sm:size-32">
        <span className="font-display text-lg leading-tight font-medium italic sm:text-xl">{v.short}</span>
      </div>
      {v.dimensions.map((d, i) => (
        <motion.button
          key={d.name}
          type="button"
          onClick={() => onPick(i)}
          aria-pressed={dim === i}
          className="absolute max-w-[8.5rem] -translate-x-1/2 -translate-y-1/2 cursor-pointer text-center sm:max-w-[10rem]"
          style={{ left: `${(pts[i].x / W) * 100}%`, top: `${(pts[i].y / H) * 100}%` }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease }}
        >
          <span
            className={cn(
              'mx-auto mb-2 block size-3 rounded-full transition-all duration-500',
              dim === i ? 'scale-150 bg-hot shadow-[0_0_18px_4px_rgba(56,200,255,0.6)]' : 'bg-peri/60',
            )}
          />
          <span className={cn('font-display text-base leading-tight transition-colors sm:text-xl', dim === i ? 'text-fg' : 'text-muted')}>
            {d.name}
          </span>
        </motion.button>
      ))}
    </div>
  )
}

export function Variables() {
  const [vi, setVi] = useState(0)
  const [di, setDi] = useState(0)
  const v = variables[vi]
  const dim = v.dimensions[Math.min(di, v.dimensions.length - 1)]

  return (
    <Section id="variables">
      <SectionHeader
        eyebrow="06 · Variables"
        title="Dos variables, *siete dimensiones*"
        lead="Definición conceptual tomada de la teoría y definición operacional propia. Toca una dimensión del mapa para ver sus indicadores y los autores que la respaldan."
      />

      <div className="mt-14 flex gap-8 border-b border-line" role="tablist" aria-label="Variable">
        {variables.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={vi === i}
            onClick={() => {
              setVi(i)
              setDi(0)
            }}
            className={cn(
              'relative cursor-pointer pb-4 text-left font-display text-xl transition-colors sm:text-3xl',
              vi === i ? 'text-fg' : 'text-muted hover:text-fg',
            )}
          >
            <span className="block text-[10px] tracking-[0.26em] text-eyebrow uppercase">{x.kicker}</span>
            {x.name}
            {vi === i && <motion.span layoutId="var-tab" className="absolute right-0 bottom-[-1px] left-0 h-[2px] bg-hot" />}
          </button>
        ))}
      </div>

      <div className="mt-14 grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={v.id}
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.45, ease }}
            >
              <Map v={v} dim={di} onPick={setDi} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${v.id}-${dim.name}`}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease }}
            >
              <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Dimensión</p>
              <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">{dim.name}</h3>
              <p className="mt-2 text-[13px] text-accent italic">{dim.authors}</p>
              <ul className="mt-6 list-none space-y-3">
                {dim.indicators.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-snug text-muted">
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-4 flex-none bg-hot" />
                    {x}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`def-${v.id}`}
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-2 md:gap-16"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Definición conceptual</p>
            <p className="mt-4 font-display text-2xl leading-snug">{v.conceptual}</p>
            <p className="mt-3 text-[13px] text-accent italic">{v.conceptualCite}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Definición operacional</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{v.operational}</p>
            <p className="mt-3 text-[13px] text-accent italic">{v.items} ítems · escala Likert de 5 puntos</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <Reveal>
        <span className="sr-only">Fin de variables</span>
      </Reveal>
    </Section>
  )
}

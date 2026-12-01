import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { levels } from '../../data/research'
import type { LevelRow } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const N = levels.n
const pct = (n: number) => ((n / N) * 100).toFixed(1).replace('.', ',')

const tones = ['bg-peri/30', 'bg-peri/60', 'bg-hot'] as const
const names = ['Bajo', 'Medio', 'Alto'] as const

function StackedBar({ row, big, index }: { row: LevelRow; big?: boolean; index: number }) {
  const reduce = useReducedMotion()
  const vals = [row.low, row.mid, row.high]
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className={cn('font-display leading-tight', big ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl')}>{row.name}</p>
      </div>
      <div
        className={cn('mt-3 flex w-full gap-[3px] overflow-hidden rounded-full', big ? 'h-4' : 'h-2.5')}
        role="img"
        aria-label={`${row.name}: ${vals.map((v, i) => `${names[i]} ${v} de ${N}`).join(', ')}`}
      >
        {vals.map((v, i) => (
          <motion.span
            key={names[i]}
            className={cn('h-full origin-left', tones[i])}
            style={{ width: `${(v / N) * 100}%` }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.06 * index + i * 0.1, ease }}
          />
        ))}
      </div>
      <ul className="mt-2 grid list-none grid-cols-3 gap-3 text-[12px] text-muted tabular-nums sm:text-[13px]">
        {vals.map((v, i) => (
          <li key={names[i]} className={cn(i === 2 && 'text-right', i === 1 && 'text-center')}>
            <span className={cn('font-display text-lg text-fg sm:text-xl', big && 'sm:text-2xl')}>{v}</span> · {pct(v)} %
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Descriptive() {
  const [tab, setTab] = useState<'ecosystem' | 'perception'>('ecosystem')
  const data = levels[tab]
  const tabs = [
    { id: 'ecosystem' as const, kicker: 'Variable 01', label: 'Ecosistemas emprendedores' },
    { id: 'perception' as const, kicker: 'Variable 02', label: 'Percepción de oportunidades' },
  ]

  return (
    <Section id="descriptivo">
      <SectionHeader
        eyebrow="14 · Resultados descriptivos"
        title="La mayoría se ubica en un nivel *medio*"
        lead={`Niveles bajo, medio y alto construidos con baremos de rango dividido entre tres (n = ${N}). Alterna entre las dos variables.`}
      />

      <div className="mt-14 flex gap-8 border-b border-line" role="tablist" aria-label="Variable">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn('relative cursor-pointer pb-4 text-left font-display text-xl transition-colors sm:text-3xl', tab === t.id ? 'text-fg' : 'text-muted hover:text-fg')}
          >
            <span className="block text-[10px] tracking-[0.26em] text-eyebrow uppercase">{t.kicker}</span>
            {t.label}
            {tab === t.id && <motion.span layoutId="desc-tab" className="absolute right-0 bottom-[-1px] left-0 h-[2px] bg-hot" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease }}
          className="mt-14 grid items-start gap-14 lg:grid-cols-12 lg:gap-20"
        >
          <div className="lg:col-span-7">
            <StackedBar row={data.total} big index={0} />
            <p className="mt-12 mb-6 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Por dimensión</p>
            <div className="space-y-8">
              {data.dims.map((d, i) => (
                <StackedBar key={d.name} row={d} index={i + 1} />
              ))}
            </div>
            <ul className="mt-10 flex list-none gap-6 text-[12px] text-muted">
              {names.map((n, i) => (
                <li key={n} className="flex items-center gap-2">
                  <span className={cn('size-2.5 rounded-full', tones[i])} /> {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10 lg:col-span-5 lg:pt-4">
            {data.insights.map((x) => (
              <div key={x.title} className="border-l border-hot pl-6">
                <p className="font-display text-2xl leading-snug">{x.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <Reveal className="mt-20 max-w-3xl">
        <p className="text-[14px] leading-relaxed text-muted">
          La lectura por dimensión le da una pista concreta a las incubadoras sobre dónde reforzar su acompañamiento: un programa que solo refuerce el conocimiento técnico, sin trabajar la capacidad de generar ideas distintas, podría dejar ese vacío sin atender.
        </p>
      </Reveal>
    </Section>
  )
}

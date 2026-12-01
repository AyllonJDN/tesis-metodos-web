import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { sample } from '../../data/research'
import { ease } from '../../lib/utils'
import { Metric } from '../ui/Metric'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function Part({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.span>
  )
}

function Split({ label, parts, index }: { label: string; parts: { name: string; pct: number }[]; index: number }) {
  const reduce = useReducedMotion()
  return (
    <Reveal delay={index * 0.1}>
      <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{label}</p>
      <div className="mt-4 flex h-[3px] w-full gap-1" role="img" aria-label={parts.map((p) => `${p.name} ${p.pct} %`).join(', ')}>
        {parts.map((p, i) => (
          <motion.span
            key={p.name}
            className="origin-left rounded-full bg-hot"
            style={{ width: `${p.pct}%`, opacity: 1 - i * 0.28 }}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.1 * i, ease }}
          />
        ))}
      </div>
      <ul className="mt-4 flex list-none flex-wrap gap-x-8 gap-y-3">
        {parts.map((p) => (
          <li key={p.name}>
            <span className="font-display text-3xl tabular-nums">{p.pct.toFixed(1).replace('.', ',')} %</span>
            <span className="ml-2 text-[13px] text-muted">{p.name}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Sample() {
  const reduce = useReducedMotion()
  const { formula } = sample
  return (
    <Section id="muestra">
      <SectionHeader
        eyebrow="08 · Muestra"
        title={`De la referencia teórica de ${sample.referenceTotal} a los *${sample.actual} estudiantes* encuestados`}
        lead="Primero se calcula el tamaño de referencia con la fórmula de población infinita; luego se describe la muestra efectiva."
      />

      <div className="mt-16 grid items-center gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div
            className="flex items-center gap-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-medium"
            role="img"
            aria-label="n = (Z al cuadrado por p por q) dividido entre e al cuadrado"
          >
            <Part delay={0}>
              <i className="text-accent">n</i>
            </Part>
            <Part delay={0.15} className="text-muted">=</Part>
            <span className="inline-flex flex-col items-center">
              <Part delay={0.3} className="px-2 pb-1">{formula.numerator}</Part>
              <motion.span
                className="h-px w-full origin-left bg-peri"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.5, ease }}
              />
              <Part delay={0.7} className="pt-1">{formula.denominator}</Part>
            </span>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
            {sample.params.map((p, i) => (
              <Reveal key={p.symbol} delay={0.2 + i * 0.1}>
                <dt className="font-display text-3xl italic">
                  <span className="text-accent">{p.symbol}</span> = {p.value}
                </dt>
                <dd className="mt-1 text-xs text-muted">{p.label}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal className="mt-10">
            <p className="font-display text-2xl leading-snug">
              n = (1,96² × 0,5 × 0,5) / 0,05² = <span className="text-accent tabular-nums">{sample.raw.toFixed(2).replace('.', ',')}</span>
              <span className="text-muted"> → </span>
              <span className="tabular-nums">{sample.referenceTotal}</span>{' '}
              <span className="text-muted">de referencia</span>
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5">
          <div className="border-l border-hot pl-8">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Muestra efectiva</p>
            <Metric value={sample.actual} numberClassName="text-[clamp(7rem,16vw,11rem)] text-accent italic" label="estudiantes" labelClassName="text-eyebrow" />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12 max-w-3xl">
        <p className="text-sm leading-relaxed text-muted">{sample.note}</p>
      </Reveal>

      <div className="mt-24 grid gap-14 border-t border-line pt-12 md:mt-28 lg:grid-cols-3 lg:gap-12">
        {sample.demographics.map((d, i) => (
          <Split key={d.label} {...d} index={i} />
        ))}
        <Reveal delay={0.2}>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Ciclo académico</p>
          <p className="mt-4 font-display text-3xl leading-tight">8.º al 10.º ciclo</p>
          <p className="mt-2 text-[13px] leading-snug text-muted">{sample.cycle}</p>
        </Reveal>
      </div>
    </Section>
  )
}

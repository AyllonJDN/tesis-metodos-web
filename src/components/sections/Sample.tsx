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

function Bar({ name, n, pct, index, total }: { name: string; n: number; pct: number; index: number; total?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <div className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-3 md:grid-cols-[12rem_1fr_9rem] md:items-center">
      <p className="font-display text-2xl leading-none">{name}</p>
      <p className="flex items-baseline justify-end gap-3 md:order-3">
        <span className="font-display text-4xl leading-none tabular-nums">{n}</span>
        <span className="w-14 text-right text-sm text-muted tabular-nums">{pct.toFixed(1)} %</span>
      </p>
      <div className="relative col-span-2 h-px bg-line md:order-2 md:col-span-1" role="img" aria-label={`${name}: ${n} estudiantes, ${pct.toFixed(1)} %`}>
        <motion.span
          className="absolute inset-y-[-1px] left-0 origin-left bg-gradient-to-r from-transparent to-hot"
          style={{ width: `${total ? 100 : pct * 3}%` }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, delay: 0.15 * index, ease }}
        />
      </div>
    </div>
  )
}

export function Sample() {
  const reduce = useReducedMotion()
  const { formula } = sample
  return (
    <Section id="muestra">
      <SectionHeader eyebrow="07 · Muestra" title={`La meta muestral es de *${sample.total} ${sample.unit}*`} lead="Fórmula de población infinita, con 95 % de confianza y 5 % de margen de error." />

      <div className="mt-16 grid items-center gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Metric value={sample.total} numberClassName="text-[clamp(7rem,20vw,14rem)] text-accent italic" label={sample.unit} labelClassName="text-eyebrow" />
        </Reveal>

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
              <span className="tabular-nums">{sample.total}</span> <span className="text-accent italic">{sample.unit}</span>
            </p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">{sample.rounding}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 space-y-8 md:mt-32">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Distribución por incubadora</p>
        </Reveal>
        {sample.distribution.map((d, i) => (
          <Bar key={d.name} name={d.name} n={d.n} pct={d.pct} index={i} />
        ))}
        <Bar name="Total" n={sample.total} pct={sample.totalPct} index={3} total />
      </div>

      <Reveal className="mt-10 max-w-3xl">
        <p className="border-l border-hot pl-5 text-sm leading-relaxed text-muted">{sample.note}</p>
      </Reveal>
    </Section>
  )
}

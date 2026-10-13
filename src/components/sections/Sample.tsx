import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { sample } from '../../data/research'
import { ease } from '../../lib/utils'
import { Metric } from '../ui/Metric'
import { Reveal } from '../ui/Reveal'
import { SampleBar } from '../ui/SampleBar'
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

export function Sample() {
  const reduce = useReducedMotion()
  const { formula } = sample
  return (
    <Section id="muestra" tone="light" z={80}>
      <SectionHeader eyebrow="05 · Muestra" title={`La meta muestral es de *${sample.total} ${sample.unit}*`} />

      <div className="mt-16 grid items-stretch gap-8 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <Reveal className="flex flex-col justify-center lg:col-span-5">
          <Metric
            value={sample.total}
            numberClassName="text-[clamp(7rem,22vw,15rem)] text-accent italic"
            label={sample.unit}
            labelClassName="text-eyebrow"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="vars-dark h-full rounded-[2rem] bg-grape p-7 sm:p-10">
            <div
              className="flex items-center justify-center gap-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-medium"
              role="img"
              aria-label="n = (Z al cuadrado por p por q) dividido entre e al cuadrado"
            >
              <Part delay={0}>
                <i className="text-accent">n</i>
              </Part>
              <Part delay={0.15} className="text-muted">
                =
              </Part>
              <span className="inline-flex flex-col items-center">
                <Part delay={0.3} className="px-2 pb-1">
                  {formula.numerator}
                </Part>
                <motion.span
                  className="h-px w-full origin-left bg-peri"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.5, ease }}
                />
                <Part delay={0.7} className="pt-1">
                  {formula.denominator}
                </Part>
              </span>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {sample.params.map((p, i) => (
                <Reveal key={p.symbol} delay={0.3 + i * 0.1}>
                  <div className="h-full rounded-2xl border border-line bg-card p-4">
                    <dt className="font-display text-3xl italic">
                      <span className="text-accent">{p.symbol}</span> = {p.value}
                    </dt>
                    <dd className="mt-1 text-xs text-muted">
                      {p.label ? `${p.label} = ${p.detail}` : ' '}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            <div className="mt-10 flex flex-col items-center gap-2 border-t border-line pt-8 text-center">
              <Metric value={sample.raw} decimals={2} numberClassName="text-5xl" />
              <ArrowDown className="size-5 text-hot" aria-hidden="true" />
              <p className="font-display text-3xl font-medium">
                {sample.total} <span className="text-accent italic">{sample.unit}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 space-y-6 rounded-[2rem] border border-line bg-card p-6 sm:p-10 md:mt-20">
        {sample.distribution.map((d, i) => (
          <SampleBar key={d.name} name={d.name} n={d.n} pct={d.pct} share={d.pct} index={i} />
        ))}
        <SampleBar name="Total" n={sample.total} pct={sample.totalPct} share={sample.totalPct} index={3} total />
      </div>

      <Reveal className="mt-8 max-w-3xl">
        <p className="border-l-2 border-hot pl-5 text-sm leading-relaxed text-muted">{sample.note}</p>
      </Reveal>
    </Section>
  )
}

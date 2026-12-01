import { motion, useReducedMotion } from 'framer-motion'
import { problem } from '../../data/research'
import { ease } from '../../lib/utils'
import { Metric } from '../ui/Metric'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function FunnelRow({ value, label, index }: { value: number; label: string; index: number }) {
  const reduce = useReducedMotion()
  return (
    <div className="grid items-center gap-x-6 gap-y-2 md:grid-cols-[8.5rem_1fr_minmax(0,17rem)]">
      <Metric
        value={value}
        decimals={1}
        numberClassName="text-[clamp(2.6rem,4.4vw,3.6rem)] italic text-accent"
        className="md:text-right"
      />
      <div className="relative h-[3px] rounded-full bg-line" role="img" aria-label={`${value} % ${label}`}>
        <motion.span
          className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-peri/20 to-hot"
          style={{ width: `${value}%` }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, delay: 0.12 * index, ease }}
        />
      </div>
      <p className="text-[14px] leading-snug text-muted">{label}</p>
    </div>
  )
}

export function Problem() {
  return (
    <Section id="problema">
      <SectionHeader
        eyebrow="01 · Problema"
        title="Casi todos *ven* la oportunidad. Pocos la *concretan*."
        lead={`De cada 100 peruanos adultos, así se va reduciendo el camino entre percibir una oportunidad y consolidar un negocio. Fuente: ${problem.source}.`}
      />

      <div className="mt-16 space-y-7 md:mt-20">
        {problem.funnel.map((f, i) => (
          <FunnelRow key={f.label} {...f} index={i} />
        ))}
      </div>

      <dl className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-2">
        {problem.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.1}>
            <dt className="font-display text-5xl leading-none text-accent italic tabular-nums">{f.value}</dt>
            <dd className="mt-3 max-w-xs text-[14px] leading-snug text-muted">{f.label}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-24 grid items-start gap-14 md:mt-32 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{problem.gap.kicker}</p>
          <p className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.3rem)] leading-snug text-balance">{problem.gap.text}</p>
          <p className="mt-4 text-[13px] text-accent italic">{problem.gap.cites}</p>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Pregunta de investigación</p>
          <p className="mt-4 border-l border-hot pl-6 font-display text-[clamp(1.3rem,2.1vw,1.7rem)] leading-snug italic">{problem.question}</p>
        </Reveal>
      </div>

      <div className="mt-24 grid gap-10 border-t border-line pt-12 md:mt-32 md:grid-cols-3 md:gap-12">
        {problem.justification.map((j, i) => (
          <Reveal key={j.kind} delay={i * 0.1}>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Justificación</p>
            <h3 className="mt-2 font-display text-3xl font-medium italic">{j.kind}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{j.text}</p>
            <p className="mt-3 text-[12px] leading-snug text-accent italic">{j.cite}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

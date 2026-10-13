import { motion, useReducedMotion } from 'framer-motion'
import { method } from '../../data/research'
import type { Source } from '../../data/research'
import { ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

interface ColumnProps {
  label: string
  headline: string
  text: string
  sources: Source[]
  delay: number
}

function Column({ label, headline, text, sources, delay }: ColumnProps) {
  return (
    <Reveal delay={delay}>
      <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{label}</p>
      <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight font-medium text-balance">{headline}</h3>
      <p className="mt-5 text-[15px] leading-relaxed text-muted">{text}</p>
      <ul className="mt-8 list-none space-y-5 border-l border-line pl-6">
        {sources.map((s) => (
          <li key={s.cite}>
            <p className="font-display text-xl text-accent italic">{s.cite}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">{s.role}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

function Flow() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mt-24 md:mt-32">
      <motion.span
        aria-hidden="true"
        className="absolute top-[0.55rem] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-transparent via-hot to-transparent md:block"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease }}
      />
      <ol className="relative grid list-none gap-6 md:grid-cols-4">
        {method.flow.map((f, i) => (
          <Reveal key={f} delay={i * 0.15}>
            <li className="md:text-center">
              <span className="block size-[1.1rem] rounded-full bg-hot shadow-[0_0_20px_4px_rgba(56,200,255,0.55)] md:mx-auto" aria-hidden="true" />
              <p className="mt-4 font-display text-3xl font-medium italic">{f}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export function Method() {
  const { quantitative: q, deductive: d } = method
  return (
    <Section id="metodo">
      <SectionHeader eyebrow="01 · Método" title="Medir primero. *Contrastar* después." />
      <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-24">
        <Column label={q.label} headline={q.headline} text={q.text} sources={q.sources} delay={0} />
        <Column label={d.label} headline={d.headline} text={d.text} sources={d.sources} delay={0.15} />
      </div>
      <Flow />
      <Reveal className="mx-auto mt-20 max-w-3xl text-center">
        <p className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] leading-snug text-balance italic">{method.closing}</p>
      </Reveal>
    </Section>
  )
}

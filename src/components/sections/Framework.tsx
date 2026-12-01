import { motion, useReducedMotion } from 'framer-motion'
import { framework } from '../../data/research'
import type { Milestone } from '../../data/research'
import { ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function Timeline({ kicker, name, milestones, dims, anchor, delay }: {
  kicker: string
  name: string
  milestones: Milestone[]
  dims: string
  anchor: string
  delay: number
}) {
  const reduce = useReducedMotion()
  return (
    <Reveal delay={delay}>
      <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{kicker}</p>
      <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] leading-tight font-medium">{name}</h3>
      <ol className="relative mt-8 list-none space-y-8 pl-8">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.45rem] w-px bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[0.45rem] w-px origin-top bg-hot"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          transition={{ duration: 1.6, delay: 0.2 + delay, ease }}
        />
        {milestones.map((m) => (
          <li key={m.cite} className="relative">
            <span aria-hidden="true" className="absolute top-[0.55rem] -left-8 block size-[0.95rem] rounded-full bg-hot shadow-[0_0_16px_3px_rgba(56,200,255,0.5)]" />
            <p className="flex items-baseline gap-3">
              <span className="font-display text-2xl text-accent italic">{m.cite}</span>
              <span className="text-sm text-eyebrow tabular-nums">{m.year}</span>
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted sm:text-[15px]">{m.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 font-display text-xl leading-snug">{dims}</p>
      <p className="mt-2 text-[13px] text-accent italic">{anchor}</p>
    </Reveal>
  )
}

export function Framework() {
  const { ecosystem: e, perception: p } = framework
  return (
    <Section id="marco">
      <SectionHeader
        eyebrow="02 · Marco teórico"
        title="Dos teorías que se *encuentran* en el estudiante"
        lead="Cada variable tiene su propio recorrido teórico. La tesis las conecta a través de la interdependencia entre la persona y su entorno."
      />

      <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-24">
        <Timeline {...e} delay={0} />
        <Timeline {...p} delay={0.15} />
      </div>

      <Reveal className="mx-auto mt-24 max-w-3xl text-center md:mt-32">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">La relación esperada</p>
        <p className="mt-5 font-display text-[clamp(1.5rem,2.8vw,2.1rem)] leading-snug text-balance italic">{framework.relation}</p>
        <p className="mt-4 text-[13px] text-accent italic">{framework.relationCite}</p>
      </Reveal>

      <div className="mt-24 md:mt-32">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Antecedentes que respaldan la relación, pero no la miden</p>
        </Reveal>
        <ul className="mt-8 grid list-none gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {framework.antecedents.map((a, i) => (
            <Reveal key={a.cite} delay={i * 0.08}>
              <li>
                <p className="font-display text-5xl leading-none text-accent/80 italic tabular-nums">{a.n.toLocaleString('es-PE')}</p>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-eyebrow uppercase">participantes · {a.where}</p>
                <p className="mt-4 font-display text-lg leading-tight text-accent italic">{a.cite}</p>
                <p className="mt-1 text-[13px] leading-snug text-muted">{a.finding}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

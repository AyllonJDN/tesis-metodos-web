import { motion, useReducedMotion } from 'framer-motion'
import { unit } from '../../data/research'
import { ease } from '../../lib/utils'
import { AnimatedConnector } from '../ui/AnimatedConnector'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function Satellite({ verb, object, delay }: { verb: string; object: string; delay: number }) {
  return (
    <Reveal delay={delay} className="w-full max-w-xs lg:w-64 lg:max-w-none">
      <div className="rounded-[1.75rem] border border-line bg-card p-6 text-center transition-colors duration-500 hover:border-hot/70 lg:text-left">
        <p className="font-display text-[2.1rem] leading-none font-medium text-accent italic">{verb}</p>
        <p className="mt-3 text-[15px] leading-snug text-muted">{object}</p>
      </div>
    </Reveal>
  )
}

function StudentFigure() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="relative flex size-52 flex-none items-center justify-center sm:size-60"
      initial={reduce ? false : { scale: 0.7, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease }}
    >
      <svg viewBox="0 0 240 240" className="size-full" role="img" aria-label="Silueta abstracta del estudiante">
        <circle cx="120" cy="120" r="116" fill="none" stroke="#B9E3FF" strokeOpacity="0.25" />
        <g className="spin-slow" style={{ transformOrigin: '120px 120px' }}>
          <circle cx="120" cy="120" r="98" fill="none" stroke="#38C8FF" strokeOpacity="0.7" strokeDasharray="2 9" />
          <circle cx="218" cy="120" r="4.5" fill="#38C8FF" />
        </g>
        <circle cx="120" cy="120" r="78" fill="#031433" stroke="#B9E3FF" strokeOpacity="0.4" />
        <circle cx="120" cy="96" r="22" fill="#B9E3FF" />
        <path d="M72 170 C 76 138, 100 128, 120 128 C 140 128, 164 138, 168 170 C 150 186, 90 186, 72 170 Z" fill="#B9E3FF" fillOpacity="0.9" />
      </svg>
    </motion.div>
  )
}

export function Unit() {
  return (
    <Section id="unidad" tone="grape" z={90}>
      <SectionHeader eyebrow="Unidad de análisis" title={unit.title} />

      <div className="mt-16 flex flex-col items-center md:mt-24">
        <div className="flex w-full flex-col items-center lg:flex-row lg:justify-center">
          <Satellite {...unit.actions[0]} delay={0} />
          <div className="lg:hidden">
            <AnimatedConnector axis="v" size="2.5rem" />
          </div>
          <div className="hidden w-full max-w-28 lg:flex">
            <AnimatedConnector axis="h" className="flex-1" />
          </div>
          <StudentFigure />
          <div className="lg:hidden">
            <AnimatedConnector axis="v" size="2.5rem" delay={0.3} />
          </div>
          <div className="hidden w-full max-w-28 lg:flex">
            <AnimatedConnector axis="h" className="flex-1" delay={0.3} />
          </div>
          <Satellite {...unit.actions[2]} delay={0.3} />
        </div>
        <AnimatedConnector axis="v" size="2.75rem" delay={0.5} />
        <Satellite {...unit.actions[1]} delay={0.5} />
      </div>

      <Reveal className="mx-auto mt-20 max-w-3xl text-center">
        <p className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] leading-snug text-balance">{unit.text}</p>
      </Reveal>
    </Section>
  )
}

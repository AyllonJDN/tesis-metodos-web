import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { validation } from '../../data/research'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Validation() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <Section id="validacion">
      <SectionHeader eyebrow="10 · Validación" title="Antes del campo, el instrumento debe *demostrar calidad*" />

      <ol ref={ref} className="relative mt-16 grid list-none gap-12 md:mt-24 md:grid-cols-5 md:gap-6">
        <span aria-hidden="true" className="absolute top-[0.55rem] bottom-6 left-[0.55rem] w-px bg-line md:right-[10%] md:bottom-auto md:left-[10%] md:h-px md:w-auto" />
        <motion.span
          aria-hidden="true"
          className="absolute top-[0.55rem] bottom-6 left-[0.55rem] w-px origin-top bg-hot md:hidden"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-[0.55rem] right-[10%] left-[10%] hidden h-px origin-left bg-hot md:block"
          style={{ scaleX: reduce ? 1 : scrollYProgress }}
        />
        {validation.steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <li className="relative pl-10 md:pl-0 md:text-center">
              <span className="absolute top-0 left-0 block size-[1.1rem] rounded-full bg-hot shadow-[0_0_18px_3px_rgba(56,200,255,0.5)] md:static md:mx-auto" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.2em] text-eyebrow tabular-nums md:mt-5">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 font-display text-2xl font-medium">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

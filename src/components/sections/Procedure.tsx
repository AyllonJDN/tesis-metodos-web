import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { ethics, procedure } from '../../data/research'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Procedure() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })

  return (
    <Section id="procedimiento">
      <SectionHeader eyebrow="12 · Procedimiento" title="Cuatro pasos, del formulario a la *base de datos*" />

      <ol ref={ref} className="relative mx-auto mt-16 max-w-4xl list-none md:mt-24">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.55rem] w-px bg-line md:left-1/2" />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[0.55rem] w-px origin-top bg-hot md:left-1/2"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        {procedure.map((p, i) => (
          <Reveal key={p.title}>
            <li className="relative grid gap-2 pb-14 pl-10 last:pb-0 md:grid-cols-2 md:gap-24 md:pl-0">
              <span className="absolute top-1 left-0 block size-[1.1rem] rounded-full bg-hot shadow-[0_0_18px_3px_rgba(56,200,255,0.5)] md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
              <div className={cn(i % 2 === 0 ? 'md:text-right' : 'md:order-2')}>
                <p className="font-display text-5xl leading-none text-accent/50 italic tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-display text-3xl font-medium">{p.title}</h3>
              </div>
              <p className={cn('text-[15px] leading-relaxed text-muted', i % 2 === 0 ? '' : 'md:order-1 md:text-right')}>{p.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-28 border-t border-line pt-12 md:mt-36">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Ética durante todo el proceso</p>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-accent italic">{ethics.intro}</p>
        </Reveal>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ethics.items.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.1}>
              <dt className="font-display text-2xl font-medium italic">{e.name}</dt>
              <dd className="mt-2 text-[14px] leading-relaxed text-muted">{e.text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  )
}

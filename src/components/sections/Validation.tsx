import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import { validation } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Validation() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const last = validation.steps.length - 1

  return (
    <Section id="validacion" tone="dark" z={110}>
      <SectionHeader eyebrow="Validación" title="Antes del campo, el instrumento debe *demostrar calidad*" />

      <ol ref={ref} className="relative mt-16 grid list-none gap-10 md:mt-24 md:grid-cols-5 md:gap-5">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-px bg-line md:top-6 md:right-[10%] md:bottom-auto md:left-[10%] md:h-px md:w-auto" />
        <motion.span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-6 w-px origin-top bg-hot md:hidden"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-6 right-[10%] left-[10%] hidden h-px origin-left bg-hot md:block"
          style={{ scaleX: reduce ? 1 : scrollYProgress }}
        />
        {validation.steps.map((s, i) => {
          const end = i === last
          return (
            <motion.li
              key={s.title}
              initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease }}
              className="relative flex gap-5 md:flex-col md:items-center md:gap-6 md:text-center"
            >
              <span
                className={cn(
                  'relative z-10 flex size-12 flex-none items-center justify-center rounded-full border font-display text-xl',
                  end ? 'border-hot bg-hot text-grape-deep' : 'border-line bg-grape-deep',
                )}
              >
                {end ? <Check className="size-5" strokeWidth={2} aria-hidden="true" /> : i + 1}
              </span>
              <div className="flex-1">
                {'kicker' in s && s.kicker && (
                  <p className="mb-1 text-[10px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{s.kicker}</p>
                )}
                <h3 className="font-display text-[1.7rem] leading-tight font-medium">{s.title}</h3>
                {'text' in s && s.text && <p className="mt-3 text-[14px] leading-relaxed text-muted">{s.text}</p>}
              </div>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}

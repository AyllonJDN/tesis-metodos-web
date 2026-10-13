import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { cn, ease } from '../../lib/utils'

interface Step {
  title: string
  text: string
}

/** Línea de tiempo vertical cuyo trazo se construye con el scroll. */
export function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })

  return (
    <ol ref={ref} className="relative mx-auto max-w-5xl list-none">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-line md:left-1/2" />
      <motion.span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-6 w-px origin-top bg-hot md:left-1/2"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
      {steps.map((s, i) => {
        const right = i % 2 === 1
        return (
          <li key={s.title} className="relative pb-14 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-x-24 md:pl-0">
            <motion.span
              aria-hidden="true"
              className="absolute top-3 left-6 z-10 size-4 -translate-x-1/2 rounded-full border-2 border-hot bg-cream md:left-1/2"
              initial={reduce ? false : { scale: 0.5, backgroundColor: '#FFFAF5' }}
              whileInView={{ scale: 1, backgroundColor: '#F47358' }}
              viewport={{ once: true, margin: '0px 0px -35% 0px' }}
              transition={{ duration: 0.7, ease }}
            />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.9, ease }}
              className={cn(
                'rounded-[1.5rem] border border-line bg-card p-6 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(71,11,36,0.45)] sm:p-8',
                right ? 'md:col-start-2' : 'md:col-start-1',
              )}
            >
              <p className="flex items-baseline gap-4">
                <span className="font-display text-6xl leading-none text-accent italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs font-semibold tracking-[0.24em] uppercase">{s.title}</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          </li>
        )
      })}
    </ol>
  )
}

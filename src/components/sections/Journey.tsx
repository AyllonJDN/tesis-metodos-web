import { motion, useReducedMotion } from 'framer-motion'
import { journey } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Journey() {
  const reduce = useReducedMotion()
  return (
    <Section id="recorrido" tone="light" z={20}>
      <SectionHeader eyebrow="Recorrido" title="Cómo se *construye* el estudio" />

      <ol className="relative mt-16 grid list-none gap-3 md:mt-24 md:grid-cols-7 md:gap-4">
        <span aria-hidden="true" className="absolute top-5 bottom-5 left-[1.4rem] w-px bg-line md:hidden" />
        <motion.span
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-[1.4rem] w-px origin-top bg-hot md:hidden"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease }}
        />
        <span aria-hidden="true" className="absolute top-[3.25rem] right-[7%] left-[7%] hidden h-px bg-line md:block" />
        <motion.span
          aria-hidden="true"
          className="absolute top-[3.25rem] right-[7%] left-[7%] hidden h-px origin-left bg-hot md:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease }}
        />
        {journey.map((j, i) => (
          <motion.li
            key={j.target}
            initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: 0.1 * i, ease }}
            className={cn(i % 2 === 1 && 'md:mt-16')}
          >
            <a
              href={`#${j.target}`}
              className="group relative flex items-center gap-5 py-2 md:flex-col md:items-start md:gap-4 md:py-0"
            >
              <span className="relative z-10 flex size-11 flex-none items-center justify-center rounded-full border border-line bg-cream font-display text-lg text-fg transition-all duration-500 group-hover:scale-110 group-hover:border-hot group-hover:bg-hot group-hover:text-grape-deep md:size-[3.25rem]">
                {j.num}
              </span>
              <span className="font-display text-[1.7rem] leading-none font-medium transition-colors duration-300 group-hover:text-accent">
                {j.label}
              </span>
            </a>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

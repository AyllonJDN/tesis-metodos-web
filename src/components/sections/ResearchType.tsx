import { motion, useReducedMotion } from 'framer-motion'
import { BookMarked } from 'lucide-react'
import { researchType } from '../../data/research'
import { ease } from '../../lib/utils'
import { FlowStack } from '../ui/FlowStack'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { WordReveal } from '../ui/WordReveal'

export function ResearchType() {
  const reduce = useReducedMotion()
  return (
    <Section id="tipo" tone="light" z={40}>
      <SectionHeader eyebrow="Tipo" title="Generar conocimiento antes de *intervenir*" />

      <Reveal className="relative mt-16 vars-dark overflow-hidden rounded-[2.25rem] bg-grape p-8 sm:p-12 md:mt-20 md:p-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="spin-slow pointer-events-none absolute -top-24 -right-24 w-[26rem] opacity-60"
        >
          <g fill="none" stroke="#C4D3F7" strokeOpacity="0.28">
            <circle cx="200" cy="200" r="190" strokeDasharray="2 8" />
            <circle cx="200" cy="200" r="130" />
            <circle cx="200" cy="200" r="70" strokeDasharray="2 8" />
          </g>
          <circle cx="390" cy="200" r="5" fill="#F47358" />
          <circle cx="200" cy="70" r="4" fill="#C4D3F7" />
        </svg>
        <WordReveal
          as="p"
          text={researchType.headline}
          className="relative text-[clamp(3rem,10.5vw,9rem)] leading-[0.92]"
        />
        <div className="relative mt-12 md:mt-16">
          <FlowStack
            items={researchType.steps}
            layout="responsive"
            highlightLast
            className="md:justify-between"
            nodeClassName="md:min-w-52"
          />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-7">
          <p className="font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-snug">{researchType.text}</p>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-5">
          <motion.aside
            className="flex gap-4 border-l-2 border-hot pl-5"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
          >
            <BookMarked className="mt-1 size-5 flex-none text-hot" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted">{researchType.citation}</p>
          </motion.aside>
        </Reveal>
      </div>
    </Section>
  )
}

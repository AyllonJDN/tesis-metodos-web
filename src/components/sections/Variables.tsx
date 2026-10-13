import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { variables } from '../../data/research'
import { ease } from '../../lib/utils'
import { AnimatedConnector } from '../ui/AnimatedConnector'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { VariableNode } from '../ui/VariableNode'

const [from, mid, to] = variables.flow

function Tag({ children }: { children: string }) {
  return (
    <p className="max-w-40 text-center text-[10px] font-semibold tracking-[0.22em] text-eyebrow uppercase">
      {children}
    </p>
  )
}

function Student() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="relative flex size-28 flex-none items-center justify-center rounded-full bg-grape-deep text-cream shadow-[0_20px_50px_-15px_rgba(71,11,36,0.6)]"
      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1, ease }}
    >
      <span aria-hidden="true" className="halo absolute inset-0 rounded-full border border-hot" />
      <span aria-hidden="true" className="spin-slow absolute -inset-3 rounded-full border border-dashed border-hot/60" />
      <span className="flex flex-col items-center gap-1">
        <GraduationCap className="size-6 text-peri" strokeWidth={1.4} aria-hidden="true" />
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">{mid}</span>
      </span>
    </motion.div>
  )
}

export function Variables() {
  return (
    <Section id="variables" tone="light" z={60}>
      <SectionHeader eyebrow="03 · Variables" title="Dos variables. Siete *dimensiones*." />

      <div className="mt-16 grid items-stretch gap-2 md:mt-20 lg:grid-cols-[1fr_11rem_1fr] lg:gap-6">
        <VariableNode variable={variables.ecosystem} tint="coral" />

        <Reveal delay={0.2} className="flex flex-col items-center py-6 lg:py-8">
          <Tag>{from}</Tag>
          <AnimatedConnector axis="v" className="min-h-10 lg:flex-1" size="3.5rem" />
          <Student />
          <AnimatedConnector axis="v" delay={0.4} className="min-h-10 lg:flex-1" size="3.5rem" />
          <Tag>{to}</Tag>
        </Reveal>

        <VariableNode variable={variables.perception} tint="peri" delay={0.15} />
      </div>
    </Section>
  )
}

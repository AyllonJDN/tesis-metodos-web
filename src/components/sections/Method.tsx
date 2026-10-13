import { Calculator, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { method } from '../../data/research'
import { AnimatedConnector } from '../ui/AnimatedConnector'
import { FlowStack } from '../ui/FlowStack'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function Block({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <Reveal className="h-full">
      <article className="h-full rounded-[2rem] border border-line bg-card p-8 transition-colors duration-500 hover:border-hot/60 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full border border-line text-accent">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="mt-8 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{label}</h3>
        {children}
      </article>
    </Reveal>
  )
}

export function Method() {
  return (
    <Section id="metodo" tone="dark" z={30}>
      <SectionHeader eyebrow="01 · Método" title="Medir primero. *Contrastar* después." />

      <div className="mt-16 flex flex-col items-stretch md:mt-20 lg:flex-row">
        <div className="lg:w-[46%]">
          <Block icon={Calculator} label={method.quantitative.label}>
            <p className="mt-4 font-display text-[1.7rem] leading-snug">{method.quantitative.text}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{method.quantitative.support}</p>
          </Block>
        </div>
        <div className="lg:hidden">
          <AnimatedConnector axis="v" className="py-2" size="3.5rem" />
        </div>
        <div className="hidden w-[8%] lg:flex">
          <AnimatedConnector axis="h" className="flex-1 px-2" />
        </div>
        <div className="lg:w-[46%]">
          <Block icon={Workflow} label={method.deductive.label}>
            <p className="mt-4 font-display text-[1.7rem] leading-snug">{method.deductive.text}</p>
          </Block>
        </div>
      </div>

      <div className="mt-16 rounded-[2rem] border border-line bg-card px-6 py-10 sm:px-10 md:mt-20">
        <FlowStack items={method.flow} layout="responsive" highlightLast nodeClassName="md:min-w-44" className="md:justify-between" />
      </div>

      <Reveal className="mx-auto mt-20 max-w-3xl text-center">
        <p className="font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-snug text-balance italic">{method.closing}</p>
      </Reveal>
    </Section>
  )
}

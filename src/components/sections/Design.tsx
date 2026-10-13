import { CalendarClock, Crosshair, Eye, Library } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { design } from '../../data/research'
import type { IconKey } from '../../data/research'
import { ResearchCard } from '../ui/ResearchCard'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const icons: Record<IconKey, LucideIcon> = {
  scope: Crosshair,
  manipulation: Eye,
  time: CalendarClock,
  source: Library,
}

export function Design() {
  return (
    <Section id="diseno" tone="grape" z={50}>
      <SectionHeader eyebrow="02 · Diseño" title="Cuatro decisiones definen el *diseño*" />
      <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
        {design.map((d, i) => (
          <ResearchCard key={d.kicker} index={i} icon={icons[d.icon]} kicker={d.kicker} value={d.value} text={d.text} />
        ))}
      </div>
    </Section>
  )
}

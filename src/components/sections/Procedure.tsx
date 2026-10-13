import { procedure } from '../../data/research'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { Timeline } from '../ui/Timeline'

export function Procedure() {
  return (
    <Section id="procedimiento" tone="light" z={120}>
      <SectionHeader eyebrow="07 · Procedimiento" title="Del permiso institucional al *análisis*" />
      <div className="mt-16 md:mt-24">
        <Timeline steps={procedure} />
      </div>
    </Section>
  )
}

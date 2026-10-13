import { Fragment } from 'react'
import { synthesis } from '../../data/research'
import { Footer } from '../Footer'
import { FlowStack } from '../ui/FlowStack'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Closing() {
  return (
    <Section id="cierre" tone="dark" z={130}>
      <SectionHeader eyebrow="Síntesis metodológica" title="Del ecosistema a la *oportunidad*" />

      <div className="mt-16 flex justify-center md:mt-20">
        <FlowStack items={synthesis.flow} highlightLast nodeClassName="w-full min-w-64" />
      </div>

      <Reveal className="mt-20">
        <ul className="flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-3 text-center">
          {synthesis.tags.map((t, i) => (
            <Fragment key={t}>
              {i > 0 && (
                <li aria-hidden="true" className="text-hot">
                  ·
                </li>
              )}
              <li className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] italic">{t}</li>
            </Fragment>
          ))}
        </ul>
      </Reveal>

      <Footer />
    </Section>
  )
}

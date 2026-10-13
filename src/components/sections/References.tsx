import { references } from '../../data/references'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function References() {
  return (
    <Section id="referencias">
      <SectionHeader
        eyebrow="12 · Referencias"
        title={`${references.length} fuentes que sostienen el *método*`}
        lead="Referencias bibliográficas del documento del capítulo de métodos, en orden alfabético."
      />
      <ol className="mt-14 columns-1 list-none gap-14 md:columns-2">
        {references.map((r, i) => (
          <Reveal key={r.text} y={14}>
            <li className="mb-5 break-inside-avoid text-[13px] leading-relaxed text-muted">
              <span className="mr-2 text-eyebrow tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              {r.text}
              {r.url && (
                <>
                  {' '}
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">
                    DOI
                  </a>
                </>
              )}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

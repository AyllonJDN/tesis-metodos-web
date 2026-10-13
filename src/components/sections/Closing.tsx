import { Fragment } from 'react'
import { meta, synthesis } from '../../data/research'
import { Orcid } from '../ui/Orcid'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { WordReveal } from '../ui/WordReveal'

export function Closing() {
  return (
    <Section id="cierre">
      <SectionHeader eyebrow="Síntesis metodológica" title="Del ecosistema a la *oportunidad*" />

      <Reveal className="mt-16 md:mt-20">
        <ol className="mx-auto flex max-w-4xl list-none flex-col items-center gap-3 md:flex-row md:flex-wrap md:justify-center md:gap-x-4">
          {synthesis.flow.map((f, i) => (
            <Fragment key={f}>
              {i > 0 && (
                <li aria-hidden="true" className="text-hot">
                  <span className="hidden md:inline">→</span>
                  <span className="md:hidden">↓</span>
                </li>
              )}
              <li className={i === synthesis.flow.length - 1 ? 'font-display text-3xl text-accent italic' : 'font-display text-3xl'}>{f}</li>
            </Fragment>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-20">
        <ul className="flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-3 text-center">
          {synthesis.tags.map((t, i) => (
            <Fragment key={t}>
              {i > 0 && (
                <li aria-hidden="true" className="text-hot">
                  ·
                </li>
              )}
              <li className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] text-muted italic">{t}</li>
            </Fragment>
          ))}
        </ul>
      </Reveal>

      <footer className="mt-28 text-center md:mt-40">
        <WordReveal as="p" text={`*${synthesis.thanks}*`} className="text-[clamp(4rem,12vw,9.5rem)] leading-none" />
        <Reveal delay={0.3} className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Autor</p>
            <p className="mt-1 font-display text-2xl font-medium">{meta.author.name}</p>
            <Orcid id={meta.author.orcid} />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Asesora</p>
            <p className="mt-1 font-display text-2xl font-medium">{meta.advisor.name}</p>
            <Orcid id={meta.advisor.orcid} />
          </div>
        </Reveal>
        <Reveal delay={0.4} className="mt-10 space-y-1">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-muted uppercase">{meta.university} · {meta.faculty}</p>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-muted uppercase">{meta.course}</p>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{meta.year}</p>
        </Reveal>
      </footer>
    </Section>
  )
}

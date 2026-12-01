import { recommendations } from '../../data/research'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Recommendations() {
  return (
    <Section id="recomendaciones">
      <SectionHeader
        eyebrow="18 · Recomendaciones"
        title="De la evidencia a *acciones* que se pueden seguir"
        lead="Cada recomendación nace de un resultado concreto y trae su propia forma de seguimiento."
      />

      <ol className="mt-16 grid list-none gap-x-16 gap-y-14 md:mt-24 md:grid-cols-2">
        {recommendations.map((r, i) => (
          <Reveal key={r.title} delay={(i % 2) * 0.12}>
            <li className="border-t border-line pt-8">
              <p className="flex items-baseline justify-between gap-4">
                <span className="font-display text-5xl leading-none text-accent/50 italic tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-eyebrow uppercase">{r.to}</span>
              </p>
              <h3 className="mt-4 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight font-medium">{r.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{r.text}</p>
              <dl className="mt-6 space-y-3 text-[13px] leading-snug">
                <div className="flex gap-3">
                  <dt className="w-24 flex-none text-[10px] tracking-[0.2em] text-eyebrow uppercase">Se apoya en</dt>
                  <dd className="text-accent italic">{r.why}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-24 flex-none text-[10px] tracking-[0.2em] text-eyebrow uppercase">Seguimiento</dt>
                  <dd className="text-muted">{r.follow}</dd>
                </div>
              </dl>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

import { useState } from 'react'
import { instrument } from '../../data/research'
import { cn } from '../../lib/utils'
import { Metric } from '../ui/Metric'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

function Likert() {
  const [value, setValue] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const shown = hover ?? value
  return (
    <div>
      <div className="relative">
        <span aria-hidden="true" className="absolute top-1/2 right-6 left-6 h-px -translate-y-1/2 bg-line" />
        <div className="relative flex items-center justify-between" role="radiogroup" aria-label="Escala Likert de 5 puntos">
          {instrument.likert.map((_, i) => {
            const n = i + 1
            const on = shown !== null && n <= shown
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={value === n}
                aria-label={`${n}${n === 1 ? ' · Totalmente en desacuerdo' : n === 5 ? ' · Totalmente de acuerdo' : ''}`}
                onClick={() => setValue(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(n)}
                onBlur={() => setHover(null)}
                className={cn(
                  'flex size-12 cursor-pointer items-center justify-center rounded-full border font-display text-2xl transition-all duration-500 sm:size-16 sm:text-3xl',
                  on ? 'scale-110 border-hot bg-hot text-grape-deep shadow-[0_0_28px_4px_rgba(56,200,255,0.4)]' : 'border-line bg-grape-deep/60 text-fg hover:border-hot',
                )}
              >
                {n}
              </button>
            )
          })}
        </div>
      </div>
      <div className="mt-4 flex justify-between gap-6 text-[13px] leading-snug text-muted">
        <p className="max-w-[45%]">{instrument.likert[0]}</p>
        <p className="max-w-[45%] text-right">{instrument.likert[4]}</p>
      </div>
    </div>
  )
}

export function Instrument() {
  return (
    <Section id="instrumento">
      <SectionHeader eyebrow="09 · Instrumento" title={`${instrument.total} ítems para medir *dos variables*`} lead={instrument.technique} />

      <div className="mt-16 grid items-end gap-12 md:mt-20 lg:grid-cols-12">
        <Metric
          value={instrument.total}
          label="ítems"
          className="lg:col-span-5"
          numberClassName="text-[clamp(8rem,20vw,13rem)] italic text-accent"
          labelClassName="text-eyebrow"
        />
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
          {[
            { v: instrument.ecosystem, l: 'ecosistemas emprendedores' },
            { v: instrument.perception, l: 'percepción de oportunidades' },
          ].map((m, i) => (
            <Reveal key={m.l} delay={i * 0.12}>
              <div className="border-t border-line pt-6">
                <Metric value={m.v} label={m.l} numberClassName="text-[clamp(4.5rem,8vw,6.9rem)]" labelClassName="text-muted !tracking-[0.18em]" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <dl className="mt-16 grid gap-8 sm:grid-cols-3">
        {instrument.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.1}>
            <dt className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{f.label}</dt>
            <dd className="mt-2 font-display text-3xl font-medium">{f.value}</dd>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mx-auto mt-20 max-w-3xl">
        <Likert />
      </Reveal>

      <Reveal className="mt-14">
        <p className="mx-auto max-w-2xl text-center text-[14px] leading-relaxed text-muted">{instrument.filter}</p>
      </Reveal>
    </Section>
  )
}

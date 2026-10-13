import emprendeUp from '../../assets/emprende-up.webp'
import usilVentures from '../../assets/usil-ventures.webp'
import utecVentures from '../../assets/utec-ventures.webp'
import { incubators, population, sample } from '../../data/research'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Fade, ScrollStage } from '../ui/ScrollStage'
import { SectionHeader } from '../ui/SectionHeader'

const photos = [
  { src: usilVentures, alt: 'Visita a USIL Ventures' },
  { src: emprendeUp, alt: 'Encuentro con el equipo de Emprende UP' },
  { src: utecVentures, alt: 'Visita a UTEC Ventures' },
]

/** Foto completa (sin recortes) sobre su propio reflejo desenfocado. */
function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-[40svh] w-full overflow-hidden rounded-[2rem] lg:h-[68svh]">
      <img src={src} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-2xl" />
      <div className="absolute inset-0 bg-grape-deep/30" />
      <img src={src} alt={alt} className="relative size-full object-contain" />
    </div>
  )
}

function Criteria({ title, items, tone }: { title: string; items: string[]; tone: 'in' | 'out' }) {
  return (
    <Reveal>
      <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{title}</p>
      <ul className="mt-5 list-none space-y-3">
        {items.map((x) => (
          <li key={x} className="flex gap-3 text-[15px] leading-snug text-muted">
            <span aria-hidden="true" className={cn('mt-[0.2em] font-display text-lg leading-none', tone === 'in' ? 'text-hot' : 'text-muted/60')}>
              {tone === 'in' ? '+' : '–'}
            </span>
            {x}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Population() {
  return (
    <section id="poblacion" className="relative">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 md:px-10 md:pt-36">
        <SectionHeader eyebrow="06 · Población" title="El universo está distribuido entre *tres incubadoras*" lead={population.text} />

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h3 className="font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight font-medium">{population.undetermined}</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{population.undeterminedText}</p>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <Criteria title="Se incluye" items={population.include} tone="in" />
            <Criteria title="Se excluye" items={population.exclude} tone="out" />
            <Reveal className="sm:col-span-2">
              <p className="border-l border-line pl-5 text-[13px] leading-relaxed text-accent italic">{population.criteriaNote}</p>
            </Reveal>
          </div>
        </div>
      </div>

      <ScrollStage count={incubators.length} perItem={85}>
        {(active) => (
          <div className="mx-auto grid w-full max-w-[1320px] px-5 sm:px-8 md:px-10">
            {incubators.map((name, i) => {
              const d = sample.distribution[i]
              return (
                <Fade key={name} on={active === i}>
                  <div
                    className={cn(
                      'grid items-center gap-6 lg:grid-cols-12 lg:gap-16',
                      i % 2 === 1 && 'lg:[&>*:first-child]:order-2',
                    )}
                  >
                    <div className="lg:col-span-7">
                      <Photo {...photos[i]} />
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">
                        Incubadora {i + 1} de {incubators.length}
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-none font-medium italic">{name}</h3>
                      <p className="mt-5 flex items-baseline gap-3">
                        <span className="font-display text-5xl tabular-nums">{d.n}</span>
                        <span className="text-sm text-muted">estudiantes en la muestra · {d.pct.toFixed(1)} %</span>
                      </p>
                      <ol className="mt-8 flex list-none gap-2" aria-hidden="true">
                        {incubators.map((n, k) => (
                          <li key={n} className={cn('h-px flex-1 transition-all duration-700', active === k ? 'bg-hot' : 'bg-line')} />
                        ))}
                      </ol>
                    </div>
                  </div>
                </Fade>
              )
            })}
          </div>
        )}
      </ScrollStage>

      <div className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 md:px-10 md:pb-36">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{population.samplingLabel}</p>
            <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-tight font-medium">{population.samplingType}</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{population.samplingText}</p>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-6">
            <p className="text-[12px] text-accent italic">Hernández-Sampieri y Mendoza (2018) distinguen dos grandes grupos</p>
            <div className="mt-6 grid grid-cols-2 gap-8">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-eyebrow uppercase">Probabilístico</p>
                <ul className="mt-4 list-none space-y-2">
                  {population.probabilistic.map((x, i) => (
                    <li key={x} className={cn('font-display text-xl', i === 0 ? 'text-hot' : 'text-muted')}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">No probabilístico</p>
                <ul className="mt-4 list-none space-y-2">
                  {population.nonProbabilistic.map((x) => (
                    <li key={x} className="font-display text-xl text-muted/60">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 text-[13px] leading-relaxed text-muted">{population.extra}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

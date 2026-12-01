import { discussion, limitations } from '../../data/research'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Fade, ScrollStage } from '../ui/ScrollStage'
import { SectionHeader } from '../ui/SectionHeader'

export function Discussion() {
  return (
    <section id="discusion" className="relative">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 md:px-10 md:pt-36">
        <SectionHeader
          eyebrow="16 · Discusión"
          title="Cada hallazgo, frente a *los autores* que lo anticipan"
          lead="Los resultados se contrastan con teoría y antecedentes: dónde coinciden y dónde se diferencian. Sigue bajando."
        />
      </div>
      <ScrollStage count={discussion.length} perItem={95}>
        {(active) => (
          <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 sm:px-8 md:px-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-display text-6xl leading-none text-accent/40 italic tabular-nums lg:text-7xl">{String(active + 1).padStart(2, '0')}</p>
              <div className="mt-4 grid lg:mt-6">
                {discussion.map((d, i) => (
                  <Fade key={d.title} on={active === i}>
                    <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{d.kicker}</p>
                    <h3 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.02] font-medium text-balance">{d.title}</h3>
                    <p className="mt-4 flex items-baseline gap-3">
                      <span className="font-display text-5xl leading-none text-accent italic tabular-nums">ρ = {d.rho.toFixed(3).replace('.', ',')}</span>
                    </p>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{d.finding}</p>
                  </Fade>
                ))}
              </div>
              <ol className="mt-6 flex list-none gap-2" aria-hidden="true">
                {discussion.map((d, i) => (
                  <li key={d.title} className={cn('h-px flex-1 transition-all duration-700', active === i ? 'bg-hot' : 'bg-line')} />
                ))}
              </ol>
            </div>
            <div className="grid lg:col-span-7 lg:pt-10">
              {discussion.map((d, i) => (
                <Fade key={d.title} on={active === i}>
                  <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Coincide con</p>
                  <ul className="mt-4 list-none space-y-5">
                    {d.echoes.map((x) => (
                      <li key={x.cite} className="border-l border-line pl-6">
                        <p className="font-display text-xl text-accent italic">{x.cite}</p>
                        <p className="mt-1 text-[14px] leading-relaxed text-muted sm:text-[15px]">{x.text}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Matiz</p>
                  <p className="mt-2 font-display text-xl leading-snug sm:text-[1.55rem]">{d.twist}</p>
                </Fade>
              ))}
            </div>
          </div>
        )}
      </ScrollStage>

      <div className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 md:px-10 md:pb-36">
        <Reveal className="border-t border-line pt-12">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Limitaciones</p>
          <ul className="mt-6 grid list-none gap-8 md:grid-cols-3">
            {limitations.map((l, i) => (
              <li key={l} className="flex gap-4 text-[15px] leading-snug text-muted">
                <span className="font-display text-3xl leading-none text-accent/60 italic tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

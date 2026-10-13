import { design } from '../../data/research'
import { cn } from '../../lib/utils'
import { Fade, ScrollStage } from '../ui/ScrollStage'
import { SectionHeader } from '../ui/SectionHeader'

export function Design() {
  return (
    <section id="diseno" className="relative">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 md:px-10 md:pt-36">
        <SectionHeader
          eyebrow="03 · Diseño de investigación"
          title="Cuatro criterios, *cuatro definiciones* de base"
          lead="Cada criterio se define con libros de metodología y luego se aplica a esta tesis. Sigue bajando: el diseño cambia con el scroll."
        />
      </div>
      <ScrollStage count={design.length} perItem={85}>
        {(active) => (
          <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 sm:px-8 md:px-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-display text-6xl leading-none text-accent/40 italic tabular-nums lg:text-7xl">
                {String(active + 1).padStart(2, '0')}
              </p>
              <div className="mt-4 grid lg:mt-6">
                {design.map((d, i) => (
                  <Fade key={d.value} on={active === i}>
                    <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{d.kicker}</p>
                    <h3 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02] font-medium text-balance">{d.value}</h3>
                    <p className="mt-3 text-[15px] text-muted">{d.summary}</p>
                  </Fade>
                ))}
              </div>
              <ol className="mt-6 flex list-none gap-2" aria-hidden="true">
                {design.map((d, i) => (
                  <li key={d.value} className={cn('h-px flex-1 transition-all duration-700', active === i ? 'bg-hot' : 'bg-line')} />
                ))}
              </ol>
            </div>
            <div className="grid lg:col-span-7 lg:pt-14">
              {design.map((d, i) => (
                <Fade key={d.value} on={active === i}>
                  <ul className="list-none space-y-5">
                    {d.definitions.map((x) => (
                      <li key={x.cite} className="border-l border-line pl-6">
                        <p className="font-display text-xl text-accent italic">{x.cite}</p>
                        <p className="mt-1 text-[14px] leading-relaxed text-muted sm:text-[15px]">{x.text}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">En esta tesis</p>
                  <p className="mt-2 font-display text-xl leading-snug sm:text-2xl">{d.application}</p>
                </Fade>
              ))}
            </div>
          </div>
        )}
      </ScrollStage>
    </section>
  )
}

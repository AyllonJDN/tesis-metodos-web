import { researchType } from '../../data/research'
import { cn } from '../../lib/utils'
import { Fade, ScrollStage } from '../ui/ScrollStage'
import { SectionHeader } from '../ui/SectionHeader'

export function ResearchType() {
  const defs = researchType.definitions
  const labels = [...defs.map((d) => d.cite), 'En esta tesis']
  return (
    <section id="tipo" className="relative">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 md:px-10 md:pt-36">
        <SectionHeader eyebrow="02 · Tipo de investigación" title={researchType.headline} lead={researchType.intro} />
      </div>
      <ScrollStage count={labels.length} perItem={60}>
        {(active) => (
          <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-5 sm:px-8 md:px-10 lg:grid-cols-12 lg:gap-16">
            <ol className="flex list-none gap-5 lg:col-span-4 lg:flex-col lg:gap-6">
              {labels.map((c, i) => (
                <li key={c} className={cn('flex items-center gap-4 transition-all duration-700', active === i ? 'opacity-100' : 'opacity-35')}>
                  <span className={cn('h-px bg-hot transition-all duration-700', active === i ? 'w-10' : 'w-4')} />
                  <span className="hidden font-display text-xl sm:inline">{c}</span>
                  <span className="font-display text-xl sm:hidden">{i + 1}</span>
                </li>
              ))}
            </ol>
            <div className="grid lg:col-span-8">
              {defs.map((d, i) => (
                <Fade key={d.cite} on={active === i}>
                  <p className="font-display text-[clamp(1.6rem,3.2vw,2.7rem)] leading-snug text-balance">“{d.quote}”</p>
                  <p className="mt-6 text-sm tracking-wide text-accent">— {d.cite}</p>
                </Fade>
              ))}
              <Fade on={active === defs.length}>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Aplicación a esta tesis</p>
                <p className="mt-5 font-display text-[clamp(1.6rem,3.2vw,2.7rem)] leading-snug text-balance">{researchType.application}</p>
              </Fade>
            </div>
          </div>
        )}
      </ScrollStage>
    </section>
  )
}

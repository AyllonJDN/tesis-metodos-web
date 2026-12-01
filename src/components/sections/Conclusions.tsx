import { motion, useReducedMotion } from 'framer-motion'
import { conclusions } from '../../data/research'
import { ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

export function Conclusions() {
  const reduce = useReducedMotion()
  return (
    <Section id="conclusiones">
      <SectionHeader eyebrow="17 · Conclusiones" title={conclusions.headline} />

      <ul className="mt-16 list-none divide-y divide-line border-y border-line md:mt-24">
        {conclusions.items.map((c, i) => (
          <Reveal key={c.id}>
            <li className="grid items-center gap-x-10 gap-y-4 py-8 lg:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1.3fr)]">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-eyebrow uppercase">{c.id}</span>
              <h3 className="font-display text-3xl leading-tight font-medium">{c.name}</h3>
              <div>
                <p className="font-display text-5xl leading-none text-accent italic tabular-nums">ρ = {c.rho.toFixed(3).replace('.', ',')}</p>
                <div className="relative mt-4 h-[3px] rounded-full bg-line" role="img" aria-label={`rho ${c.rho}`}>
                  <motion.span
                    className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-peri/20 to-hot"
                    style={{ width: `${c.rho * 100}%` }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, delay: 0.1 * i, ease }}
                  />
                </div>
              </div>
              <p className="text-[14px] leading-relaxed text-muted">{c.meaning}</p>
            </li>
          </Reveal>
        ))}
      </ul>

      <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Aporte</p>
          <dl className="mt-5 space-y-5">
            <div>
              <dt className="font-display text-2xl italic">Teórico</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-muted">{conclusions.contribution.theory}</dd>
            </div>
            <div>
              <dt className="font-display text-2xl italic">Práctico</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-muted">{conclusions.contribution.practice}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Alcance</p>
          <p className="mt-5 border-l border-hot pl-6 font-display text-[clamp(1.3rem,2.1vw,1.7rem)] leading-snug italic">{conclusions.scope}</p>
        </Reveal>
      </div>
    </Section>
  )
}

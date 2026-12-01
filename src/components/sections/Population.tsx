import { motion, useReducedMotion } from 'framer-motion'
import { population } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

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

const W = 760
const H = 300
const incubators = [
  { label: 'Incubadora 1', y: 60 },
  { label: 'Incubadora 2', y: 150 },
  { label: 'Incubadora 3', y: 240 },
]

/** Cómo se llegó a los estudiantes: investigador → 3 incubadoras anónimas → estudiantes voluntarios. */
function Access() {
  const reduce = useReducedMotion()
  const you = { x: 70, y: 150 }
  const mid = 330
  const out = { x: 690, y: 150 }
  return (
    <div className="relative mx-auto aspect-[760/300] w-full max-w-[860px]">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        {incubators.map((n, i) => (
          <g key={n.label}>
            <motion.path
              d={`M ${you.x} ${you.y} C ${you.x + 130} ${you.y}, ${mid - 130} ${n.y}, ${mid} ${n.y}`}
              fill="none"
              stroke="#38C8FF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease }}
            />
            <motion.path
              d={`M ${mid + 130} ${n.y} C ${mid + 250} ${n.y}, ${out.x - 150} ${out.y}, ${out.x - 40} ${out.y}`}
              fill="none"
              stroke="#B9E3FF"
              strokeOpacity="0.4"
              strokeDasharray="2 7"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 1.3, delay: 0.9 + i * 0.15, ease }}
            />
            <rect x={mid} y={n.y - 22} width="130" height="44" rx="22" fill="#031433" fillOpacity="0.8" stroke="#B9E3FF" strokeOpacity="0.35" />
          </g>
        ))}
        <circle cx={you.x} cy={you.y} r="9" fill="#38C8FF" />
        <circle cx={out.x - 30} cy={out.y} r="9" fill="#38C8FF" />
        <circle cx={out.x - 30} cy={out.y} r="20" fill="none" stroke="#38C8FF" strokeOpacity="0.5" className={reduce ? '' : 'halo'} />
      </svg>
      {incubators.map((n) => (
        <span
          key={n.label}
          className="absolute -translate-y-1/2 text-center font-display text-lg text-fg sm:text-xl"
          style={{ left: `${((mid + 65) / W) * 100}%`, top: `${(n.y / H) * 100}%`, transform: 'translate(-50%, -50%)' }}
        >
          {n.label}
        </span>
      ))}
      <span className="absolute -translate-x-1/2 text-center text-[10px] font-semibold tracking-[0.2em] text-peri uppercase sm:text-[11px]" style={{ left: `${(you.x / W) * 100}%`, top: '60%' }}>
        Investigador
      </span>
      <span className="absolute -translate-x-1/2 text-center text-[10px] font-semibold tracking-[0.2em] text-peri uppercase sm:text-[11px]" style={{ left: `${((out.x - 30) / W) * 100}%`, top: '62%' }}>
        Estudiantes<br />voluntarios
      </span>
    </div>
  )
}

export function Population() {
  return (
    <Section id="poblacion">
      <SectionHeader eyebrow="07 · Población y muestreo" title="Un universo sin registro único: *población infinita*" lead={population.text} />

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

      <div className="mt-24 md:mt-32">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{population.samplingLabel}</p>
          <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-tight font-medium">{population.samplingType}</h3>
        </Reveal>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Access />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-muted">{population.samplingText}</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t border-line pt-10">
          <div className="grid grid-cols-2 gap-8 sm:max-w-xl">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">Probabilístico</p>
              <ul className="mt-4 list-none space-y-2">
                {population.probabilistic.map((x) => (
                  <li key={x} className="font-display text-xl text-muted/60">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-eyebrow uppercase">No probabilístico</p>
              <ul className="mt-4 list-none space-y-2">
                {population.nonProbabilistic.map((x, i) => (
                  <li key={x} className={cn('font-display text-xl', i === 0 ? 'text-hot' : 'text-muted')}>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-muted">{population.extra}</p>
        </Reveal>
      </div>
    </Section>
  )
}

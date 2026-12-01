import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { reliability } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const fmt = (n: number) => n.toFixed(3).replace('.', ',')

/** Barra de 0,60 a 1,00 con las bandas de interpretación de la escala. */
function Gauge({ label, value, symbol, index }: { label: string; value: number; symbol: string; index: number }) {
  const reduce = useReducedMotion()
  const pos = ((value - 0.6) / 0.4) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] tracking-[0.2em] text-muted uppercase">{label}</span>
        <span className="font-display text-3xl tabular-nums">
          <span className="text-accent italic">{symbol}</span> = {fmt(value)}
        </span>
      </div>
      <div className="relative mt-3 flex h-[3px] gap-[2px]" role="img" aria-label={`${symbol} ${fmt(value)}`}>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className={cn('h-full w-1/4 rounded-full', k === 0 ? 'bg-line' : k === 1 ? 'bg-peri/30' : k === 2 ? 'bg-peri/55' : 'bg-hot/80')} />
        ))}
        <motion.span
          className="absolute -top-[5px] size-[13px] -translate-x-1/2 rounded-full bg-hot shadow-[0_0_16px_3px_rgba(56,200,255,0.55)]"
          style={{ left: `${pos}%` }}
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 + index * 0.1, ease }}
        />
      </div>
    </div>
  )
}

export function Validation() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <Section id="validacion">
      <SectionHeader
        eyebrow="11 · Validez y confiabilidad"
        title="Antes de interpretar, el instrumento debe *demostrar calidad*"
        lead="Hernández-Sampieri y Mendoza (2018): la validez es el grado en que un instrumento mide lo que pretende medir; la confiabilidad, el grado en que produce resultados consistentes."
      />

      <ol ref={ref} className="relative mt-16 grid list-none gap-12 md:mt-24 md:grid-cols-5 md:gap-6">
        <span aria-hidden="true" className="absolute top-[0.55rem] bottom-6 left-[0.55rem] w-px bg-line md:right-[10%] md:bottom-auto md:left-[10%] md:h-px md:w-auto" />
        <motion.span
          aria-hidden="true"
          className="absolute top-[0.55rem] bottom-6 left-[0.55rem] w-px origin-top bg-hot md:hidden"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-[0.55rem] right-[10%] left-[10%] hidden h-px origin-left bg-hot md:block"
          style={{ scaleX: reduce ? 1 : scrollYProgress }}
        />
        {reliability.steps.map((s, i) => {
          const pending = s.status === 'pendiente'
          return (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="relative pl-10 md:pl-0 md:text-center">
                <span
                  className={cn(
                    'absolute top-0 left-0 block size-[1.1rem] rounded-full md:static md:mx-auto',
                    pending ? 'border border-hot bg-grape-deep' : 'bg-hot shadow-[0_0_18px_3px_rgba(56,200,255,0.5)]',
                  )}
                  aria-hidden="true"
                />
                <p className="text-[11px] tracking-[0.2em] text-eyebrow tabular-nums md:mt-5">
                  {String(i + 1).padStart(2, '0')}
                  {pending && <span className="ml-2 text-accent">· siguiente paso</span>}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          )
        })}
      </ol>

      <div className="mt-28 md:mt-36">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">Resultado de la prueba piloto · n = 57</p>
        </Reveal>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {reliability.rows.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="grid items-center gap-6 py-8 md:grid-cols-[minmax(0,1fr)_2fr_2fr] md:gap-12">
                <div>
                  <h3 className="font-display text-2xl font-medium">{r.name}</h3>
                  <p className="text-[13px] text-muted">{r.items} ítems</p>
                </div>
                <Gauge label="Alfa de Cronbach" symbol="α" value={r.alpha} index={i} />
                <Gauge label="Omega de McDonald" symbol="ω" value={r.omega} index={i} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <ul className="flex list-none flex-wrap gap-x-10 gap-y-2 text-[13px] text-muted">
            {reliability.scale.map((b) => (
              <li key={b.label}>
                <span className="font-display text-lg text-fg">{b.label}</span> · {b.from.toFixed(2).replace('.', ',')} a {b.to === 1 ? '1,00' : (b.to - 0.01).toFixed(2).replace('.', ',')}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-accent italic">{reliability.scaleCite}. Los tres instrumentos superan 0,80: confiabilidad adecuada para continuar con la recolección.</p>
        </Reveal>
      </div>
    </Section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { analysis, relations } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { Fade, ScrollStage } from '../ui/ScrollStage'
import { SectionHeader } from '../ui/SectionHeader'

const { baremo } = analysis

/** Recta numérica 27 → 50 con los dos cortes del baremo. */
function Baremo({ on }: { on: boolean }) {
  const reduce = useReducedMotion()
  const pos = (v: number) => ((v - baremo.min) / baremo.range) * 100
  const zones = [
    { name: 'Bajo', from: baremo.min, to: baremo.cuts[0], n: 13, tone: 'bg-peri/25' },
    { name: 'Medio', from: baremo.cuts[0], to: baremo.cuts[1], n: 29, tone: 'bg-peri/55' },
    { name: 'Alto', from: baremo.cuts[1], to: baremo.max, n: 15, tone: 'bg-hot' },
  ]
  return (
    <div className="w-full">
      <ol className="grid list-none grid-cols-3 gap-4 text-center">
        {[
          ['Mínimo', '27'],
          ['Máximo', '50'],
          ['Rango', '23'],
        ].map(([k, v]) => (
          <li key={k}>
            <p className="font-display text-4xl tabular-nums sm:text-5xl">{v}</p>
            <p className="text-[10px] tracking-[0.22em] text-eyebrow uppercase">{k}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center font-display text-xl text-muted sm:text-2xl">
        23 ÷ 3 = <span className="text-accent italic">7,67</span>
        <span className="mx-3 text-hot">→</span>
        27 + 7,67 = <span className="text-fg">34,7</span>
        <span className="mx-2 text-muted/50">·</span>
        34,7 + 7,67 = <span className="text-fg">42,3</span>
      </p>
      <div className="relative mt-12">
        <div className="flex h-[6px] w-full overflow-hidden rounded-full">
          {zones.map((z, i) => (
            <motion.span
              key={z.name}
              className={cn('h-full origin-left', z.tone)}
              style={{ width: `${pos(z.to) - pos(z.from)}%` }}
              animate={{ scaleX: on || reduce ? 1 : 0 }}
              transition={{ duration: 1, delay: on ? 0.2 + i * 0.25 : 0, ease }}
            />
          ))}
        </div>
        {[baremo.min, ...baremo.cuts, baremo.max].map((v) => (
          <span
            key={v}
            className="absolute top-3 -translate-x-1/2 text-[12px] text-muted tabular-nums"
            style={{ left: `${pos(v)}%` }}
          >
            {String(v).replace('.', ',')}
          </span>
        ))}
      </div>
      <ul className="mt-14 grid list-none grid-cols-3 gap-4 text-center">
        {zones.map((z) => (
          <li key={z.name}>
            <p className="font-display text-3xl italic">{z.name}</p>
            <p className="mt-1 text-[13px] text-muted">
              <span className="text-fg tabular-nums">{z.n}</span> estudiantes
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-[12px] text-muted">Ejemplo real: variable ecosistemas emprendedores, suma de 10 ítems por estudiante.</p>
    </div>
  )
}

function Normality() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-x-6 border-b border-line pb-3 text-[10px] tracking-[0.22em] text-eyebrow uppercase">
        <span>Variable / dimensión</span>
        <span className="text-right">D</span>
        <span className="text-right">p</span>
        <span className="w-24 text-right">Distribución</span>
      </div>
      <ul className="list-none divide-y divide-line">
        {analysis.normality.map((r) => (
          <li key={r.name} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-x-6 py-3">
            <span className="font-display text-lg leading-tight sm:text-xl">{r.name}</span>
            <span className="text-right text-sm text-muted tabular-nums">{r.d.toFixed(3).replace('.', ',')}</span>
            <span className={cn('text-right text-sm tabular-nums', r.p < 0.05 ? 'text-accent' : 'text-muted')}>{r.p.toFixed(3).replace('.', ',')}</span>
            <span
              className={cn(
                'w-24 rounded-full border px-2 py-0.5 text-center text-[11px] tracking-wide',
                r.normal ? 'border-hot bg-hot text-grape-deep' : 'border-line text-muted',
              )}
            >
              {r.normal ? 'Normal' : 'No normal'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Choice() {
  return (
    <div className="mx-auto w-full max-w-md text-center">
      <p className="font-display text-3xl italic sm:text-4xl">¿Todas las variables son normales?</p>
      <p className="mt-3 text-[13px] text-muted">5 de 6 no cumplen el supuesto (p &lt; 0,05)</p>
      <div className="mt-8 grid grid-cols-2 gap-6">
        <div className="rounded-3xl border border-line p-5 opacity-50">
          <p className="text-[10px] tracking-[0.22em] text-muted uppercase">Sí</p>
          <p className="mt-2 font-display text-2xl line-through decoration-hot">Pearson</p>
        </div>
        <div className="rounded-3xl border border-hot bg-hot/10 p-5 shadow-[0_0_30px_-8px_rgba(56,200,255,0.6)]">
          <p className="text-[10px] tracking-[0.22em] text-eyebrow uppercase">No</p>
          <p className="mt-2 font-display text-2xl text-accent italic">Spearman</p>
        </div>
      </div>
      <p className="mt-6 text-[13px] leading-relaxed text-muted">Un mismo criterio para las cinco relaciones, sin exigir normalidad.</p>
    </div>
  )
}

function Contrast() {
  return (
    <div className="w-full">
      <ul className="list-none divide-y divide-line border-y border-line">
        {relations.map((r) => (
          <li key={r.id} className="grid grid-cols-[2.6rem_1fr_auto_auto] items-center gap-x-4 py-3 sm:gap-x-6">
            <span className="text-sm text-eyebrow">{r.id === 'general' ? 'HG' : r.id}</span>
            <span className="font-display text-lg leading-tight sm:text-xl">Ecosistema × {r.label.toLowerCase()}</span>
            <span className="font-display text-xl tabular-nums sm:text-2xl">ρ = {r.rho.toFixed(3).replace('.', ',')}</span>
            <span className="hidden text-[12px] text-muted sm:block">p &lt; 0,001</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-4 font-display text-xl italic sm:text-2xl">
        <span className="text-muted">p &lt; 0,05</span>
        <span className="text-hot">→</span>
        <span>se rechaza H₀</span>
        <span className="text-hot">→</span>
        <span className="text-accent">se acepta la hipótesis</span>
      </p>
    </div>
  )
}

export function Analysis() {
  const { steps } = analysis
  return (
    <section id="analisis" className="relative">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 md:px-10 md:pt-36">
        <SectionHeader
          eyebrow="13 · Análisis de datos"
          title="Cuatro decisiones, *una detrás de otra*"
          lead={`${analysis.intro} Sigue bajando: el paso cambia con el scroll.`}
        />
      </div>
      <ScrollStage count={steps.length} perItem={85}>
        {(active) => (
          <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 sm:px-8 md:px-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-display text-6xl leading-none text-accent/40 italic tabular-nums lg:text-7xl">{String(active + 1).padStart(2, '0')}</p>
              <div className="mt-4 grid lg:mt-6">
                {steps.map((s, i) => (
                  <Fade key={s.title} on={active === i}>
                    <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{s.kicker}</p>
                    <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] font-medium text-balance">{s.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.text}</p>
                    <p className="mt-3 text-[13px] text-accent italic">{s.cite}</p>
                  </Fade>
                ))}
              </div>
              <ol className="mt-6 flex list-none gap-2" aria-hidden="true">
                {steps.map((s, i) => (
                  <li key={s.title} className={cn('h-px flex-1 transition-all duration-700', active === i ? 'bg-hot' : 'bg-line')} />
                ))}
              </ol>
            </div>
            <div className="grid items-center lg:col-span-7">
              <Fade on={active === 0}>
                <Baremo on={active === 0} />
              </Fade>
              <Fade on={active === 1}>
                <Normality />
              </Fade>
              <Fade on={active === 2}>
                <Choice />
              </Fade>
              <Fade on={active === 3}>
                <Contrast />
              </Fade>
            </div>
          </div>
        )}
      </ScrollStage>
    </section>
  )
}

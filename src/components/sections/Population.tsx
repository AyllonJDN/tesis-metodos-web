import { motion, useReducedMotion } from 'framer-motion'
import { CircleHelp } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import usilPhoto from '../../assets/usil-ventures.webp'
import upPhoto from '../../assets/emprende-up.webp'
import utecPhoto from '../../assets/utec-ventures.webp'
import { incubators, population } from '../../data/research'
import { cn, ease, seeded } from '../../lib/utils'
import { AnimatedConnector } from '../ui/AnimatedConnector'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const DOTS = 30

const PHOTOS: Record<string, { src: string; alt: string; pos: string }> = {
  'USIL Ventures': { src: usilPhoto, alt: 'Visita a USIL Ventures', pos: 'object-[50%_20%]' },
  'Emprende UP': { src: upPhoto, alt: 'Encuentro con el equipo de Emprende UP', pos: 'object-[50%_50%]' },
  'UTEC Ventures': { src: utecPhoto, alt: 'Visita a UTEC Ventures', pos: 'object-[50%_60%]' },
}

/** Nube decorativa de estudiantes con una selección aleatoria sutil. */
function Cluster({ name, seed }: { name: string; seed: number }) {
  const reduce = useReducedMotion()
  const dots = useMemo(() => {
    const rnd = seeded(seed)
    return Array.from({ length: DOTS }, () => ({ x: 8 + rnd() * 84, y: 8 + rnd() * 84 }))
  }, [seed])
  const [picked, setPicked] = useState<number[]>([4, 13, 22])

  useEffect(() => {
    if (reduce) return
    const pick = () => {
      const set = new Set<number>()
      while (set.size < 3) set.add(Math.floor(Math.random() * DOTS))
      setPicked([...set])
    }
    const id = window.setInterval(pick, 2200 + seed * 7)
    return () => window.clearInterval(id)
  }, [reduce, seed])

  return (
    <figure>
      <svg viewBox="0 0 100 100" className="aspect-square w-full" role="img" aria-label={`Estudiantes de ${name}`}>
        <circle cx="50" cy="50" r="49" fill="none" stroke="#B9E3FF" strokeOpacity="0.2" strokeDasharray="1 3" />
        {dots.map((d, i) => {
          const on = picked.includes(i)
          return (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={on ? 3.4 : 1.9}
              fill={on ? '#38C8FF' : '#B9E3FF'}
              fillOpacity={on ? 1 : 0.5}
              style={{ transition: 'all 0.9s cubic-bezier(0.22,1,0.36,1)' }}
            />
          )
        })}
      </svg>
      <figcaption className="mt-2 text-center text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
        {name}
      </figcaption>
    </figure>
  )
}

export function Population() {
  const reduce = useReducedMotion()
  return (
    <Section id="poblacion" tone="dark" z={70}>
      <SectionHeader
        eyebrow="04 · Población"
        title="El universo está distribuido entre *tres incubadoras*"
        lead={population.text}
      />

      <div className="mt-16 md:mt-20">
        <ul className="grid list-none gap-4 md:grid-cols-3 md:gap-6">
          {incubators.map((name, i) => (
            <motion.li
              key={name}
              initial={reduce ? false : { opacity: 0, y: 26, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.12, ease }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-line bg-card transition-colors duration-500 hover:border-hot/70"
            >
              <img
                src={PHOTOS[name].src}
                alt={PHOTOS[name].alt}
                loading="lazy"
                className={cn('aspect-[4/3] w-full object-cover md:aspect-[4/5]', PHOTOS[name].pos)}
              />
              <div className="flex items-center gap-3 px-6 py-5">
                <span className="size-3 flex-none rounded-full bg-hot shadow-[0_0_14px_3px_rgba(56,200,255,0.55)]" aria-hidden="true" />
                <span className="font-display text-[1.7rem] leading-none font-medium">{name}</span>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="hidden md:block" aria-hidden="true">
          <svg viewBox="0 0 900 90" preserveAspectRatio="none" className="h-20 w-full">
            {['M150 0 C150 55, 450 35, 450 90', 'M450 0 L450 90', 'M750 0 C750 55, 450 35, 450 90'].map((d, i) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke="#38C8FF"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease }}
              />
            ))}
          </svg>
        </div>
        <div className="md:hidden">
          <AnimatedConnector axis="v" className="items-center" size="3rem" />
        </div>

        <Reveal className="mx-auto max-w-2xl">
          <div className="rounded-[2rem] border border-dashed border-hot/70 bg-card p-8 text-center sm:p-10">
            <CircleHelp className="mx-auto size-7 text-hot" strokeWidth={1.4} aria-hidden="true" />
            <h3 className="mt-4 font-display text-[clamp(1.9rem,3.5vw,2.6rem)] leading-tight font-medium uppercase tracking-[0.04em]">
              {population.undetermined}
            </h3>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">{population.undeterminedText}</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-24 grid items-center gap-12 md:mt-32 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase">{population.samplingLabel}</p>
          <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-tight font-medium">
            {population.samplingType}
          </h3>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{population.samplingText}</p>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-7">
          <div className={cn('grid grid-cols-3 gap-3 sm:gap-8')}>
            {incubators.map((n, i) => (
              <Cluster key={n} name={n} seed={11 + i * 17} />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

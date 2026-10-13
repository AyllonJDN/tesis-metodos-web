import { motion, useReducedMotion } from 'framer-motion'
import { unit } from '../../data/research'
import { ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const sats = [
  { x: 60, y: 70, a: 'start' },
  { x: 440, y: 70, a: 'end' },
  { x: 250, y: 400, a: 'middle' },
] as const

function Orbit() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-[500/440] w-full max-w-[560px]">
      <svg viewBox="0 0 500 440" className="absolute inset-0 size-full overflow-visible" role="img" aria-label="El estudiante en el centro: percibe, responde, identifica">
        <circle cx="250" cy="215" r="150" fill="none" stroke="#B9E3FF" strokeOpacity="0.15" />
        <g className="spin-slow" style={{ transformOrigin: '250px 215px' }}>
          <circle cx="250" cy="215" r="120" fill="none" stroke="#38C8FF" strokeOpacity="0.6" strokeDasharray="2 9" />
          <circle cx="370" cy="215" r="4.5" fill="#38C8FF" />
        </g>
        {sats.map((s, i) => (
          <motion.path
            key={i}
            d={`M250 215 L${s.x} ${s.y + (s.y > 300 ? -20 : 18)}`}
            stroke="#38C8FF"
            strokeOpacity="0.5"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 + i * 0.2, ease }}
          />
        ))}
        <circle cx="250" cy="215" r="70" fill="#031433" fillOpacity="0.8" stroke="#B9E3FF" strokeOpacity="0.4" />
        <circle cx="250" cy="195" r="20" fill="#B9E3FF" />
        <path d="M208 255 C 212 228, 232 220, 250 220 C 268 220, 288 228, 292 255 C 276 268, 224 268, 208 255 Z" fill="#B9E3FF" fillOpacity="0.9" />
      </svg>
      {unit.actions.map((a, i) => (
        <motion.div
          key={a.verb}
          className="absolute max-w-[9rem] sm:max-w-[12rem]"
          style={{
            left: `${(sats[i].x / 500) * 100}%`,
            top: `${(sats[i].y / 440) * 100}%`,
            transform: `translate(${sats[i].a === 'start' ? '-20%' : sats[i].a === 'end' ? '-80%' : '-50%'}, ${sats[i].y > 300 ? '0' : '-100%'})`,
            textAlign: sats[i].a === 'start' ? 'left' : sats[i].a === 'end' ? 'right' : 'center',
          }}
          initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 + i * 0.2, ease }}
        >
          <p className="font-display text-3xl leading-none text-accent italic sm:text-4xl">{a.verb}</p>
          <p className="mt-2 text-[13px] leading-snug text-muted sm:text-[15px]">{a.object}</p>
        </motion.div>
      ))}
    </div>
  )
}

export function Unit() {
  return (
    <Section id="unidad">
      <SectionHeader eyebrow="08 · Unidad de análisis" title={unit.title} />
      <div className="mt-14 grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Orbit />
        </div>
        <Reveal className="lg:col-span-5">
          <p className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] leading-snug">{unit.text}</p>
          <p className="mt-6 border-l border-line pl-5 text-[14px] leading-relaxed text-muted">{unit.compare}</p>
        </Reveal>
      </div>
    </Section>
  )
}

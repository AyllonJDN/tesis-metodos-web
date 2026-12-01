import { motion, useReducedMotion } from 'framer-motion'
import { journey } from '../../data/research'
import { ease } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'

const W = 1000
const H = 560

const nodes = journey.map((j, i) => {
  const a = (-90 + (360 / journey.length) * i + 360 / journey.length / 2) * (Math.PI / 180)
  return { ...j, x: W / 2 + Math.cos(a) * 380, y: H / 2 + Math.sin(a) * 215 }
})

function MindMap() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto hidden aspect-[1000/560] w-full max-w-[1000px] md:block">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <ellipse cx={W / 2} cy={H / 2} rx="380" ry="215" fill="none" stroke="#B9E3FF" strokeOpacity="0.12" strokeDasharray="2 8" />
        {nodes.map((n, i) => (
          <motion.path
            key={n.target}
            d={`M ${W / 2} ${H / 2} Q ${(W / 2 + n.x) / 2 + (n.y - H / 2) * 0.12} ${(H / 2 + n.y) / 2 - (n.x - W / 2) * 0.12} ${n.x} ${n.y}`}
            fill="none"
            stroke="#38C8FF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.3, delay: 0.3 + i * 0.12, ease }}
          />
        ))}
      </svg>
      <motion.div
        className="absolute top-1/2 left-1/2 flex size-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(56,200,255,0.35),rgba(10,36,99,0.4)_65%,transparent_72%)] text-center"
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease }}
      >
        <span className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Tesis</span>
        <span className="mt-1 font-display text-3xl leading-none font-medium italic">Recorrido</span>
      </motion.div>
      {nodes.map((n, i) => (
        <motion.a
          key={n.target}
          href={`#${n.target}`}
          className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap"
          style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
          initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 0.9, delay: 0.7 + i * 0.12, ease }}
        >
          <span className="flex size-10 items-center justify-center rounded-full border border-line bg-grape-deep/70 text-sm text-peri transition-all duration-500 group-hover:scale-110 group-hover:border-hot group-hover:bg-hot group-hover:text-grape-deep">
            {n.num}
          </span>
          <span className="font-display text-2xl font-medium transition-colors group-hover:text-accent">{n.label}</span>
        </motion.a>
      ))}
    </div>
  )
}

export function Journey() {
  return (
    <Section id="recorrido">
      <SectionHeader
        eyebrow="Recorrido"
        title="De la pregunta a la *evidencia*"
        lead="Ocho paradas, con el proceso metodológico en el centro: cada decisión respaldada por autores de metodología y por los antecedentes revisados."
      />
      <div className="mt-16 md:mt-20">
        <MindMap />
        <ol className="list-none space-y-1 md:hidden">
          {journey.map((j, i) => (
            <Reveal key={j.target} delay={i * 0.04}>
              <li>
                <a href={`#${j.target}`} className="flex items-baseline gap-4 border-b border-line py-3">
                  <span className="w-8 text-sm text-eyebrow tabular-nums">{j.num}</span>
                  <span className="font-display text-2xl font-medium">{j.label}</span>
                </a>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

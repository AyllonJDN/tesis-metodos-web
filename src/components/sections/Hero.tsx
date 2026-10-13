import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import usilLogo from '../../assets/usil-logo.png'
import { meta } from '../../data/research'
import { ease } from '../../lib/utils'
import { Eyebrow } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'
import { Orcid } from '../ui/Orcid'
import { WordReveal } from '../ui/WordReveal'

const NODES = [
  { label: 'Ecosistema', x: 18, y: 63 },
  { label: 'Estudiante', x: 50, y: 30 },
  { label: 'Oportunidad', x: 82, y: 63 },
]
const PATHS = ['M115 190 C 190 190, 230 90, 320 90', 'M320 90 C 410 90, 450 190, 525 190']

function Constellation() {
  const reduce = useReducedMotion()
  return (
    <div className="relative aspect-[640/300] w-full" role="img" aria-label="Ecosistema, estudiante, oportunidad">
      <svg viewBox="0 0 640 300" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        {PATHS.map((d, i) => (
          <g key={d}>
            <motion.path
              d={d}
              fill="none"
              stroke="#B9E3FF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="2 6"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 1.2 + i * 0.7, ease }}
            />
            {!reduce && (
              <circle r="3.5" fill="#38C8FF">
                <animateMotion dur="4.5s" begin={`${3 + i * 1.2}s`} repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        ))}
        {NODES.map((n, i) => (
          <g key={n.label} transform={`translate(${(n.x / 100) * 640} ${(n.y / 100) * 300})`}>
            {!reduce && <circle r="9" fill="none" stroke="#38C8FF" strokeWidth="1" className="halo" style={{ animationDelay: `${i * 0.9}s` }} />}
            <motion.circle
              r="9"
              fill={i === 1 ? '#38C8FF' : '#031433'}
              stroke={i === 1 ? '#38C8FF' : '#B9E3FF'}
              strokeWidth="1.5"
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              transition={{ duration: 0.9, delay: 0.9 + i * 0.6, ease }}
            />
          </g>
        ))}
      </svg>
      {NODES.map((n, i) => (
        <motion.span
          key={n.label}
          className="absolute -translate-x-1/2 text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap text-peri uppercase sm:text-[11px] sm:tracking-[0.24em]"
          style={{ left: `${n.x}%`, top: `${n.y + (i === 1 ? -12 : 9)}%` }}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 + i * 0.6, ease }}
        >
          {n.label}
        </motion.span>
      ))}
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 140])
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -50])

  return (
    <div ref={ref}>
      <section id="hero" className="relative mx-auto flex w-full max-w-[1320px] px-5 sm:px-8 md:px-10"><div className="flex min-h-[100svh] w-full flex-col justify-between gap-12 pt-32 pb-16 md:pt-40 md:pb-14">
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { y: yBack }}
          className="pointer-events-none absolute inset-0 -z-0"
        >
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
            <g fill="none" stroke="#B9E3FF" strokeOpacity="0.14">
              <circle cx="1180" cy="260" r="260" />
              <circle cx="1180" cy="260" r="380" strokeDasharray="3 9" />
              <circle cx="1180" cy="260" r="520" />
              <circle cx="120" cy="820" r="180" strokeDasharray="3 9" />
            </g>
            <g fill="#B9E3FF" fillOpacity="0.5">
              <circle cx="1180" cy="0" r="4" />
              <circle cx="920" cy="260" r="3" />
              <circle cx="1440" cy="260" r="3" />
              <circle cx="300" cy="820" r="3" />
            </g>
          </svg>
          <span className="float-y absolute top-[28%] right-[10%] size-3 rounded-full bg-coral/80" />
          <span className="float-y absolute top-[62%] left-[6%] size-2 rounded-full bg-peri/70 [animation-delay:-2s]" />
          <span className="float-y absolute top-[18%] left-[44%] size-1.5 rounded-full bg-cream/60 [animation-delay:-4s]" />
        </motion.div>

        <motion.div style={reduce ? undefined : { y: yFront }} className="relative">
          <Reveal className="flex items-center gap-5">
            <img src={usilLogo} alt="Universidad San Ignacio de Loyola (USIL)" width={148} height={148} className="size-14 rounded-xl shadow-[0_10px_30px_-10px_rgba(56,200,255,0.55)] sm:size-16" />
            <div><p className="text-[11px] font-semibold tracking-[0.2em] text-peri uppercase">{meta.university}</p><Eyebrow className="mt-2">{meta.eyebrow}</Eyebrow></div>
          </Reveal>
          <WordReveal
            as="h1"
            text={meta.title}
            delay={0.2}
            className="mt-8 text-[clamp(2.75rem,7.2vw,5.5rem)] leading-[0.98]"
          />
        </motion.div>

        <div className="relative grid items-end gap-10 md:grid-cols-12">
          <Reveal delay={0.9} className="md:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">{meta.subtitle}</p>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-muted/80">{meta.degree}</p>
          </Reveal>
          <div className="md:col-span-7">
            <Constellation />
          </div>
        </div>

        <Reveal delay={1.2} className="relative">
          <div className="flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
            <dl className="grid gap-x-12 gap-y-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Autor</dt>
                <dd className="mt-1 font-display text-xl font-medium">{meta.author.name}</dd>
                <Orcid id={meta.author.orcid} />
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Asesora</dt>
                <dd className="mt-1 font-display text-xl font-medium">{meta.advisor.name}</dd>
                <Orcid id={meta.advisor.orcid} />
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Carrera</dt>
                <dd className="mt-1 text-muted">{meta.career}</dd>
                <dd className="text-muted">{meta.faculty}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-eyebrow uppercase">Lugar y año</dt>
                <dd className="mt-1 text-muted">{meta.place}</dd>
              </div>
            </dl>
            <a
              href="#recorrido"
              className="group flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] text-peri uppercase"
            >
              Scroll
              <span className="relative block h-10 w-px overflow-hidden bg-line">
                <span className="scroll-hint absolute inset-0 bg-coral" />
              </span>
            </a>
          </div>
        </Reveal>
      </div></section>
    </div>
  )
}

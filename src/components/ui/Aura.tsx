import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Fondo fijo de aura azul que se desplaza y cambia de matiz con el scroll. */
export function Aura() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['-15%', '45%'])
  const x1 = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['55%', '-15%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-20%', '25%'])
  const still = reduce ? { y: 0, x: 0 } : undefined
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={still ?? { y: y1, x: x1 }}
        className="absolute top-0 right-0 size-[80vmax] rounded-full opacity-60 blur-[110px]"
      >
        <div className="size-full rounded-full bg-[radial-gradient(circle,#1e6fe8_0%,#0a2463_55%,transparent_72%)]" />
      </motion.div>
      <motion.div
        style={still ?? { y: y2, x: x2 }}
        className="absolute bottom-0 left-0 size-[65vmax] rounded-full opacity-45 blur-[120px]"
      >
        <div className="size-full rounded-full bg-[radial-gradient(circle,#38c8ff_0%,#0f3a96_50%,transparent_72%)]" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,14,43,0.35),rgba(2,14,43,0.1)_40%,rgba(2,14,43,0.5))]" />
    </div>
  )
}

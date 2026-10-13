import { animate, useMotionValue, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function useCountUp(target: number, start: boolean, decimals = 0, duration = 1.8) {
  const reduce = useReducedMotion()
  const value = useMotionValue(0)
  const [shown, setShown] = useState(0)

  useEffect(() => value.on('change', setShown), [value])

  useEffect(() => {
    if (!start || reduce) return
    const controls = animate(value, target, { duration, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [start, target, duration, reduce, value])

  return (reduce && start ? target : shown).toFixed(decimals)
}

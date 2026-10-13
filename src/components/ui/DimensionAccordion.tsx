import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import type { Dimension } from '../../data/research'
import { cn, ease } from '../../lib/utils'

interface Props {
  dimensions: Dimension[]
  accentClass: string
}

export function DimensionAccordion({ dimensions, accentClass }: Props) {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()
  const uid = useId()

  return (
    <ul className="divide-y divide-line border-y border-line">
      {dimensions.map((d, i) => {
        const isOpen = open === i
        const panelId = `${uid}-${i}`
        return (
          <li key={d.name}>
            <h4>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-center gap-4 py-4 text-left"
              >
                <span className={cn('w-7 font-display text-xl italic', accentClass)}>{i + 1}</span>
                <span className="flex-1 font-display text-[1.45rem] leading-tight font-medium transition-colors group-hover:text-accent">
                  {d.name}
                </span>
                <Plus
                  className={cn(
                    'size-5 flex-none text-muted transition-transform duration-500 group-hover:text-hot',
                    isOpen && 'rotate-45',
                  )}
                  aria-hidden="true"
                />
              </button>
            </h4>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-2.5 pr-2 pb-5 pl-11">
                    {d.indicators.map((ind, k) => (
                      <motion.li
                        key={ind}
                        initial={reduce ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 * k + 0.1, ease }}
                        className="flex gap-3 text-[15px] leading-snug text-muted"
                      >
                        <span aria-hidden="true" className="mt-[0.55em] size-1.5 flex-none rounded-full bg-hot" />
                        {ind}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

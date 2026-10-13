import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { journey, sections } from '../data/research'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn, ease } from '../lib/utils'

const ids = sections.map((s) => s.id)

export function Navigation() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const current = sections.findIndex((s) => s.id === active)
  const label = sections[Math.max(current, 0)].label

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-5">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-full border border-peri/20 bg-grape-deep/75 py-2 pr-2 pl-5 text-cream backdrop-blur-md"
      >
        <a href="#hero" className="flex items-baseline gap-2 whitespace-nowrap" onClick={() => setOpen(false)}>
          <span className="font-display text-xl leading-none font-semibold italic">Métodos</span>
          <span className="hidden text-[10px] tracking-[0.24em] text-peri uppercase sm:inline">· 2026</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {journey.map((j) => {
            const on = active === j.target
            return (
              <li key={j.target}>
                <a
                  href={`#${j.target}`}
                  aria-current={on ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-3.5 py-1.5 text-[12px] tracking-wide transition-colors',
                    on ? 'text-cream' : 'text-cream/60 hover:text-cream',
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-coral/90"
                      transition={{ duration: 0.5, ease }}
                    />
                  )}
                  <span className={cn('relative', on && 'text-grape-deep')}>{j.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <p className="hidden min-w-24 text-right text-[11px] tracking-[0.2em] text-peri uppercase sm:block lg:hidden xl:block">
            <span className="tabular-nums">{String(current + 1).padStart(2, '0')}</span>
            <span className="text-cream/40"> / {sections.length}</span>
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
            className="flex cursor-pointer items-center gap-2 rounded-full bg-cream/10 py-2 pr-3 pl-4 text-[12px] transition-colors hover:bg-cream/20 lg:hidden"
          >
            <span className="max-w-32 truncate">{label}</span>
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            <span className="sr-only">Abrir menú de secciones</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-movil"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
            className="mx-auto mt-2 max-w-[1320px] rounded-3xl border border-peri/20 bg-grape-deep/95 p-3 text-cream backdrop-blur-md lg:hidden"
          >
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-4 rounded-2xl px-4 py-2.5 text-sm transition-colors hover:bg-cream/10',
                    active === s.id && 'bg-coral text-grape-deep hover:bg-coral',
                  )}
                >
                  <span className="w-6 text-[11px] tracking-widest tabular-nums opacity-60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

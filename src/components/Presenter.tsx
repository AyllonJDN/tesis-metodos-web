import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Presentation, RotateCcw, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { sections } from '../data/research'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn, ease } from '../lib/utils'

const ids: readonly string[] = sections.map((s) => s.id)
const TOTAL_MIN = sections.reduce((a, s) => a + s.min, 0)

const mmss = (sec: number) => {
  const s = Math.max(0, Math.round(Math.abs(sec)))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

/**
 * Modo presentador: atajos de teclado para saltar de sección y un cronómetro contra el guion de minutos.
 * P activa/desactiva · → / PageDown / Espacio siguiente · ← / PageUp anterior · T pausa o reanuda · Esc sale.
 */
export function Presenter() {
  const [on, setOn] = useState(false)
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const active = useActiveSection(ids)
  const index = Math.max(0, ids.indexOf(active))
  const refIndex = useRef(index)
  useEffect(() => {
    refIndex.current = index
  }, [index])

  const plan = useMemo(
    () => sections.map((s, i) => ({ ...s, start: sections.slice(0, i).reduce((a, x) => a + x.min, 0) * 60 })),
    [],
  )

  const go = useCallback((to: number) => {
    const t = Math.min(sections.length - 1, Math.max(0, to))
    document.getElementById(sections[t].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => window.clearInterval(t)
  }, [running])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'p' || e.key === 'P') {
        setOn((v) => !v)
        return
      }
      if (!on) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        go(refIndex.current + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(refIndex.current - 1)
      } else if (e.key === 't' || e.key === 'T') {
        setRunning((r) => !r)
      } else if (e.key === 'Escape') {
        setOn(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [on, go])

  const cur = plan[index]
  const expected = cur.start
  const diff = elapsed - expected
  const pace = !running && elapsed === 0 ? null : Math.abs(diff) < 20 ? 'on' : diff > 0 ? 'late' : 'early'

  return (
    <>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        aria-label="Activar modo presentador (tecla P)"
        title="Modo presentador (P)"
        className={cn(
          'fixed right-4 bottom-4 z-[105] flex cursor-pointer items-center gap-2 rounded-full border border-peri/25 bg-grape-deep/80 px-3.5 py-2.5 text-[11px] tracking-[0.18em] text-cream uppercase backdrop-blur-md transition-all hover:border-hot',
          on && 'pointer-events-none translate-y-6 opacity-0',
        )}
      >
        <Presentation className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Presentar</span>
      </button>

      <AnimatePresence>
        {on && (
          <motion.aside
            aria-label="Modo presentador"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-x-3 bottom-3 z-[105] mx-auto max-w-[1100px] rounded-3xl border border-peri/25 bg-grape-deep/90 p-3 text-cream shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-4"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => go(index - 1)} aria-label="Sección anterior" className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream/20">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Sección siguiente" className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-hot text-grape-deep transition-opacity hover:opacity-90">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div className="min-w-0 flex-1 basis-40">
                <p className="text-[10px] tracking-[0.22em] text-peri uppercase tabular-nums">
                  {String(index + 1).padStart(2, '0')} / {sections.length}
                  <span className="text-cream/40"> · guion {cur.min ? `${cur.min.toString().replace('.', ',')} min` : 'libre'}</span>
                </p>
                <p className="truncate font-display text-2xl leading-tight font-medium italic">{cur.label}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-display text-3xl leading-none tabular-nums">{mmss(elapsed)}</p>
                  <p
                    className={cn(
                      'mt-1 text-[10px] tracking-[0.18em] uppercase tabular-nums',
                      pace === 'late' ? 'text-[#ffb4a0]' : pace === 'early' ? 'text-accent' : 'text-cream/50',
                    )}
                  >
                    {pace === null
                      ? `de ${mmss(TOTAL_MIN * 60)}`
                      : pace === 'on'
                        ? 'a tiempo'
                        : pace === 'late'
                          ? `+${mmss(diff)} de retraso`
                          : `−${mmss(diff)} de adelanto`}
                  </p>
                </div>
                <button type="button" onClick={() => setRunning((r) => !r)} aria-label={running ? 'Pausar cronómetro' : 'Iniciar cronómetro'} className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream/20">
                  {running ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false)
                    setElapsed(0)
                  }}
                  aria-label="Reiniciar cronómetro"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream/20"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setOn(false)} aria-label="Salir del modo presentador" className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream/20">
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-3 h-[2px] w-full rounded-full bg-cream/10" aria-hidden="true">
              <div className="h-full rounded-full bg-hot transition-[width] duration-1000 ease-linear" style={{ width: `${Math.min(100, (elapsed / (TOTAL_MIN * 60)) * 100)}%` }} />
            </div>
            <p className="mt-2 hidden text-[10px] tracking-[0.16em] text-cream/45 uppercase sm:block">
              ← → o espacio: cambiar de sección · T: cronómetro · P / Esc: salir · Dentro de una escena animada, usa la rueda o ↑ ↓
            </p>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}

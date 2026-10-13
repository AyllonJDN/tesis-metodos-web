import { motion, useReducedMotion } from 'framer-motion'
import { createElement } from 'react'
import { cn, ease } from '../../lib/utils'

type Token = { br: true } | { word: string; em: boolean; glue: boolean }

/** `*palabra*` marca la palabra en cursiva de firma; `\n` es un salto de línea. */
function parse(text: string): Token[] {
  const tokens: Token[] = []
  text.split('\n').forEach((line, li) => {
    if (li > 0) tokens.push({ br: true })
    let first = true
    let prevSpace = true
    line.split(/(\*[^*]+\*)/).forEach((part) => {
      if (!part) return
      const em = part.startsWith('*')
      const clean = em ? part.slice(1, -1) : part
      const words = clean.split(/\s+/).filter(Boolean)
      words.forEach((word, wi) => {
        const glue = wi === 0 && !first && !prevSpace && !/^\s/.test(clean)
        tokens.push({ word, em, glue })
      })
      if (words.length) first = false
      prevSpace = /\s$/.test(clean)
    })
  })
  return tokens
}

interface Props {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
}

export function WordReveal({ text, as = 'h2', className, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  const tokens = parse(text)
  const plain = text.replace(/\*/g, '').replace(/\n/g, ' ')
  let i = 0

  const children = tokens.map((t, k) => {
    if ('br' in t) return <br key={k} className="hidden sm:block" />
    const n = i++
    return (
      <span key={k}>
        {!t.glue && k > 0 && !('br' in tokens[k - 1]) ? ' ' : ''}
        <span className="inline-block overflow-hidden pr-[0.08em] pb-[0.16em] -mr-[0.08em] -mb-[0.16em] align-bottom">
          <motion.span
            className={cn('inline-block', t.em && 'font-medium text-accent italic')}
            initial={reduce ? false : { y: '112%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, delay: delay + n * 0.055, ease }}
          >
            {t.word}
          </motion.span>
        </span>
      </span>
    )
  })

  return createElement(
    as,
    { className: cn('font-display font-medium tracking-[-0.015em]', className), 'aria-label': plain },
    <span aria-hidden="true">{children}</span>,
  )
}

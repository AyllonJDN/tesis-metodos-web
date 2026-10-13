import { meta, synthesis } from '../data/research'
import { WordReveal } from './ui/WordReveal'
import { Reveal } from './ui/Reveal'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pt-16 text-center md:mt-32 md:pt-24">
      <WordReveal
        as="p"
        text={`*${synthesis.thanks}*`}
        className="text-[clamp(4rem,12vw,9.5rem)] leading-none"
      />
      <Reveal delay={0.3} className="mt-10 space-y-1">
        <p className="font-display text-2xl font-medium">{meta.author}</p>
        <p className="text-[11px] font-semibold tracking-[0.26em] text-muted uppercase sm:text-xs">
          {meta.course}
        </p>
        <p className="text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase sm:text-xs">{meta.year}</p>
      </Reveal>
    </footer>
  )
}

import { MotionConfig } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { ScrollProgress } from './components/ScrollProgress'
import { Closing } from './components/sections/Closing'
import { Design } from './components/sections/Design'
import { Hero } from './components/sections/Hero'
import { Hypotheses } from './components/sections/Hypotheses'
import { Instrument } from './components/sections/Instrument'
import { Journey } from './components/sections/Journey'
import { Method } from './components/sections/Method'
import { Population } from './components/sections/Population'
import { Procedure } from './components/sections/Procedure'
import { References } from './components/sections/References'
import { ResearchType } from './components/sections/ResearchType'
import { Sample } from './components/sections/Sample'
import { Unit } from './components/sections/Unit'
import { Validation } from './components/sections/Validation'
import { Variables } from './components/sections/Variables'
import { Aura } from './components/ui/Aura'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Aura />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <Journey />
        <Method />
        <ResearchType />
        <Design />
        <Variables />
        <Hypotheses />
        <Population />
        <Sample />
        <Unit />
        <Instrument />
        <Validation />
        <Procedure />
        <References />
        <Closing />
      </main>
    </MotionConfig>
  )
}

import { MotionConfig } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { ScrollProgress } from './components/ScrollProgress'
import { Closing } from './components/sections/Closing'
import { Design } from './components/sections/Design'
import { Hero } from './components/sections/Hero'
import { Instrument } from './components/sections/Instrument'
import { Journey } from './components/sections/Journey'
import { Method } from './components/sections/Method'
import { Population } from './components/sections/Population'
import { Procedure } from './components/sections/Procedure'
import { ResearchType } from './components/sections/ResearchType'
import { Sample } from './components/sections/Sample'
import { Unit } from './components/sections/Unit'
import { Validation } from './components/sections/Validation'
import { Variables } from './components/sections/Variables'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <Journey />
        <Method />
        <ResearchType />
        <Design />
        <Variables />
        <Population />
        <Sample />
        <Unit />
        <Instrument />
        <Validation />
        <Procedure />
        <Closing />
      </main>
    </MotionConfig>
  )
}

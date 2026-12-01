import { MotionConfig } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { Presenter } from './components/Presenter'
import { ScrollProgress } from './components/ScrollProgress'
import { Analysis } from './components/sections/Analysis'
import { Closing } from './components/sections/Closing'
import { Conclusions } from './components/sections/Conclusions'
import { Descriptive } from './components/sections/Descriptive'
import { Design } from './components/sections/Design'
import { Discussion } from './components/sections/Discussion'
import { Framework } from './components/sections/Framework'
import { Hero } from './components/sections/Hero'
import { Hypotheses } from './components/sections/Hypotheses'
import { Inferential } from './components/sections/Inferential'
import { Instrument } from './components/sections/Instrument'
import { Journey } from './components/sections/Journey'
import { Method } from './components/sections/Method'
import { Population } from './components/sections/Population'
import { Problem } from './components/sections/Problem'
import { Procedure } from './components/sections/Procedure'
import { Recommendations } from './components/sections/Recommendations'
import { References } from './components/sections/References'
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
      <Presenter />
      <main className="relative z-10">
        <Hero />
        <Journey />
        <Problem />
        <Framework />
        <Hypotheses />
        <Method />
        <Design />
        <Variables />
        <Population />
        <Sample />
        <Unit />
        <Instrument />
        <Validation />
        <Procedure />
        <Analysis />
        <Descriptive />
        <Inferential />
        <Discussion />
        <Conclusions />
        <Recommendations />
        <References />
        <Closing />
      </main>
    </MotionConfig>
  )
}

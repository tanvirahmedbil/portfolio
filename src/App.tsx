import { useEffect } from 'react'
import { trackDotFlight } from './motion'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Film from './sections/Film'
import Proof from './sections/Proof'
import Work from './sections/Work'
import Growth from './sections/Growth'
import { Education, Experience, Skills } from './sections/Background'
import { Contact, FAQ } from './sections/Closing'

export default function App() {
  useEffect(() => trackDotFlight(), [])
  return (
    <>
      <a className="skip" href="#portfolio">Skip to the work</a>
      <Nav />
      <main>
        <Hero />
        <Film />
        <Proof />
        <Work />
        <Growth />
        <Experience />
        <Education />
        <Skills />
        <FAQ />
        <Contact />
      </main>
    </>
  )
}

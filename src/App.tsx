import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Proof from './sections/Proof'
import Work from './sections/Work'
import Hire from './sections/Hire'
import Growth from './sections/Growth'
import Background from './sections/Background'
import { Contact, FAQ } from './sections/Closing'

// The page is markup only. It is rendered once, at build time; enhance.ts adds the motion and the controls.
export default function App() {
  return (
    <>
      <a className="skip" href="#portfolio">Skip to the work</a>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Work />
        <Hire />
        <Growth />
        <Background />
        <FAQ />
        <Contact />
      </main>
    </>
  )
}

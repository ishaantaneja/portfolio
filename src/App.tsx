import { useCallback, useState } from 'react'
import { Boot, shouldBoot } from './components/Boot'
import { AlertFeed } from './components/AlertFeed'
import { About, Certs, Contact, Experience, Footer, Hero, Nav, Work, Writeups } from './components/Sections'

export default function App() {
  const [booting, setBooting] = useState(shouldBoot)
  const done = useCallback(() => setBooting(false), [])
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      {booting && <Boot onDone={done} />}
      <div className="bg" aria-hidden="true">
        <div className="bg__wash" />
        <div className="bg__hex" />
        <div className="bg__scan" />
      </div>
      <AlertFeed />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Certs />
        <Writeups />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

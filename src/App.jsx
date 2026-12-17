import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Works from './components/Works'
import About from './components/About'
import Process from './components/Process'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Modals from './components/Modals'

function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [certIndex, setCertIndex] = useState(null)

  const openContact = () => setContactOpen(true)
  const closeContact = () => setContactOpen(false)
  const openCert = (idx) => setCertIndex(idx)
  const closeCert = () => setCertIndex(null)

  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <Works />
      <About onOpenContact={openContact} />
      <Process />
      <Certificates onOpenCert={openCert} />
      <Contact onOpenContact={openContact} />
      <Modals
        contactOpen={contactOpen}
        onCloseContact={closeContact}
        certIndex={certIndex}
        onSelectCert={openCert}
        onCloseCert={closeCert}
      />
    </>
  )
}

export default App

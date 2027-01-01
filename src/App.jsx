import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Works from './components/Works'
import About from './components/About'
import Process from './components/Process'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Modals from './components/Modals'

function getInitialTheme() {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [contactOpen, setContactOpen] = useState(false)
  const [certIndex, setCertIndex] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  const openContact = () => setContactOpen(true)
  const closeContact = () => setContactOpen(false)
  const openCert = (idx) => setCertIndex(idx)
  const closeCert = () => setCertIndex(null)

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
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
        onCloseCert={closeCert}
      />
    </>
  )
}

export default App

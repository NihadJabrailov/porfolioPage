import { useEffect, useState } from 'react'
import { TRANSLATIONS } from './i18n'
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

function getInitialLang() {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'az'
  } catch {
    return 'az'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [lang, setLang] = useState(getInitialLang)
  const [contactOpen, setContactOpen] = useState(false)
  const [certIndex, setCertIndex] = useState(null)

  const t = TRANSLATIONS[lang]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.pageTitle
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [lang, t.pageTitle])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  const openContact = () => setContactOpen(true)
  const closeContact = () => setContactOpen(false)
  const openCert = (idx) => setCertIndex(idx)
  const closeCert = () => setCertIndex(null)

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={setLang}
        t={t.header}
      />
      <Hero t={t.hero} />
      <Intro t={t.intro} />
      <Works t={t.works} />
      <About onOpenContact={openContact} t={t.about} />
      <Process t={t.process} />
      <Certificates onOpenCert={openCert} t={t.certs} />
      <Contact onOpenContact={openContact} t={t.contact} />
      <Modals
        contactOpen={contactOpen}
        onCloseContact={closeContact}
        certIndex={certIndex}
        onCloseCert={closeCert}
        t={t.modals}
      />
    </>
  )
}

export default App

import { useEffect, useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleLogoClick = () => {
    if (window.innerWidth <= 760) {
      setOpen((prev) => !prev)
    } else {
      setOpen(false)
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header>
        <button
          type="button"
          className="logo"
          aria-label={open ? 'Menyunu bağla' : 'Menyunu aç'}
          aria-expanded={open}
          onClick={handleLogoClick}
        >
          <img src="/assets/logo.svg" alt="Nihad Cəbrayılov" />
        </button>
        <nav>
          <a href="#works">İşlər</a>
          <a href="#about">Haqqımda</a>
          <a href="#certs">Sertifikatlar</a>
          <a href="#contact">Əlaqə</a>
        </nav>
      </header>
      <div className={`menu${open ? ' open' : ''}`}>
        <a href="#works" onClick={close}>İşlər</a>
        <a href="#about" onClick={close}>Haqqımda</a>
        <a href="#certs" onClick={close}>Sertifikatlar</a>
        <a href="#contact" style={{ color: 'var(--y)' }} onClick={close}>Əlaqə</a>
        <div className="soc">
          <a href="https://www.instagram.com/cabrailof/" target="_blank" rel="noopener noreferrer" onClick={close}>
            Instagram ↗
          </a>
          <a href="https://www.linkedin.com/in/nihad-jabrayilov-6aa6a13a1/" target="_blank" rel="noopener noreferrer" onClick={close}>
            LinkedIn ↗
          </a>
          <a href="https://github.com/NihadJabrailov" target="_blank" rel="noopener noreferrer" onClick={close}>
            GitHub ↗
          </a>
          <a href="https://www.frontendmentor.io/profile/NihadJabrailov" target="_blank" rel="noopener noreferrer" onClick={close}>
            Frontend Mentor ↗
          </a>
        </div>
      </div>
    </>
  )
}

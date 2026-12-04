import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <header>
        <a href="#hero" className="logo" aria-label="Nihad Cəbrayılov">
          <img src="/assets/logo.svg" alt="" />
        </a>
        <nav>
          <a href="#works">İşlər</a>
          <a href="#about">Haqqımda</a>
          <a href="#certs">Sertifikatlar</a>
          <a href="#contact">Əlaqə</a>
        </nav>
        <button
          type="button"
          className="burger"
          aria-label={open ? 'Menyunu bağla' : 'Menyunu aç'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? '×' : '☰'}
        </button>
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

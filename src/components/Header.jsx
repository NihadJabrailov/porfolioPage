import { useState } from 'react'

export default function Header({ theme, onToggleTheme, lang, onChangeLang, t }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const isDark = theme === 'dark'

  return (
    <>
      <header>
        <button
          type="button"
          className="logo"
          aria-label={open ? t.closeMenu : t.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <img src="/assets/logo.svg" alt="Nihad Cəbrayılov" />
        </button>
        <div className="hdr-r">
          <nav>
            <a href="#works">{t.works}</a>
            <a href="#about">{t.about}</a>
            <a href="#certs">{t.certs}</a>
            <a href="#contact">{t.contact}</a>
          </nav>
          <div className="hdr-actions">
            <div className="lang-switch" role="group" aria-label={t.langSwitch}>
              <button
                type="button"
                className={lang === 'az' ? 'on' : ''}
                aria-pressed={lang === 'az'}
                onClick={() => onChangeLang('az')}
              >
                AZ
              </button>
              <button
                type="button"
                className={lang === 'en' ? 'on' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className="theme-btn"
              aria-label={isDark ? t.toLight : t.toDark}
              title={isDark ? t.lightTitle : t.darkTitle}
              onClick={onToggleTheme}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>
      <div className={`menu${open ? ' open' : ''}`}>
        <a href="#works" onClick={close}>{t.works}</a>
        <a href="#about" onClick={close}>{t.about}</a>
        <a href="#certs" onClick={close}>{t.certs}</a>
        <a href="#contact" style={{ color: 'var(--y-tx)' }} onClick={close}>{t.contact}</a>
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

import { useEffect, useRef, useState } from 'react'

const SOCIALS = [
  {
    name: 'Instagram',
    handle: '@cabrailof',
    href: 'https://www.instagram.com/cabrailof/',
  },
  {
    name: 'LinkedIn',
    handle: 'nihad-jabrayilov',
    href: 'https://www.linkedin.com/in/nihad-jabrayilov-6aa6a13a1/',
  },
  {
    name: 'GitHub',
    handle: '@NihadJabrailov',
    href: 'https://github.com/NihadJabrailov',
  },
  {
    name: 'Frontend Mentor',
    handle: '@NihadJabrailov',
    href: 'https://www.frontendmentor.io/profile/NihadJabrailov',
  },
]

export default function Contact({ onOpenContact }) {
  const bigRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('cabrailofnihad@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API əlçatan olmadıqda səssiz keç
    }
  }

  useEffect(() => {
    const el = bigRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact">
      <div className="sm" style={{ color: 'var(--y)' }}>
        Layihəniz var?
      </div>
      <h2 ref={bigRef} className={`big${visible ? ' in' : ''}`} id="bg2">
        <span>Gəlin</span>{' '}
        <span style={{ transitionDelay: '.15s' }}>birlikdə</span>{' '}
        <span style={{ transitionDelay: '.3s' }}>işləyək.</span>
      </h2>
      <div className="btns">
        <button
          type="button"
          className="pill on"
          id="mw"
          onClick={onOpenContact}
        >
          Mesaj yaz
        </button>
      </div>
      <div className="info">
        <a href="mailto:cabrailofnihad@gmail.com">cabrailofnihad@gmail.com</a>
        <button
          type="button"
          className={`copy-btn${copied ? ' on' : ''}`}
          onClick={handleCopyEmail}
        >
          {copied ? 'Kopyalandı ✓' : 'Kopyala'}
        </button>
      </div>
      <div className="socs">
        {SOCIALS.map((soc) => (
          <a
            key={soc.name}
            href={soc.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <b>{soc.name}</b>
              <span className="sm">{soc.handle}</span>
            </div>
            <span className="ar">↗</span>
          </a>
        ))}
      </div>
      <div className="foot">
        <div className="logo">
          <img src="/assets/logo.svg" alt="" />
        </div>
        <div className="sm">© 2026 Nihad Cəbrayılov</div>
        <a href="#hero" className="sm" style={{ color: 'var(--tx)' }}>
          Yuxarı ↑
        </a>
      </div>
    </section>
  )
}

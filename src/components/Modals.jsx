import { useCallback, useEffect, useRef, useState } from 'react'

const TO_EMAIL = 'cabrailofnihad@gmail.com'

const CERT_IMAGES = [
  '/assets/cert-boostcamp-frontend.jpg',
  '/assets/cert-boostcamp-uxui.jpg',
  '/assets/cert-hackerrank-css-basic.jpg',
]

export default function Modals({
  contactOpen,
  onCloseContact,
  certIndex,
  onSelectCert,
  onCloseCert,
}) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const emailRef = useRef(null)

  const handleCloseContact = useCallback(() => {
    setSent(false)
    onCloseContact()
  }, [onCloseContact])

  useEffect(() => {
    if (!contactOpen) return
    const timer = setTimeout(() => {
      emailRef.current?.focus()
    }, 50)
    return () => clearTimeout(timer)
  }, [contactOpen])

  useEffect(() => {
    if (!contactOpen && certIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (contactOpen) handleCloseContact()
        if (certIndex !== null) onCloseCert()
      } else if (certIndex !== null && onSelectCert) {
        if (e.key === 'ArrowRight') {
          onSelectCert((certIndex + 1) % CERT_IMAGES.length)
        } else if (e.key === 'ArrowLeft') {
          onSelectCert((certIndex - 1 + CERT_IMAGES.length) % CERT_IMAGES.length)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [contactOpen, certIndex, handleCloseContact, onSelectCert, onCloseCert])

  const handleSubmit = (e) => {
    e.preventDefault()
    const em = email.trim()
    const ms = message.trim()
    const subject = encodeURIComponent('Portfolio saytından mesaj')
    const body = encodeURIComponent(`Göndərən: ${em}\n\n${ms}`)

    const a = document.createElement('a')
    a.href = `mailto:${TO_EMAIL}?subject=${subject}&body=${body}`
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()

    setSent(true)
    setEmail('')
    setMessage('')
  }

  const certSrc = certIndex !== null ? CERT_IMAGES[certIndex] : null

  return (
    <>
      <div
        className={`md${contactOpen ? ' open' : ''}`}
        id="md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mt"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleCloseContact()
        }}
      >
        <div className="mc">
          <button
            type="button"
            className="x"
            id="mx"
            aria-label="Bağla"
            onClick={handleCloseContact}
          >
            ×
          </button>
          {!sent ? (
            <form id="mf" onSubmit={handleSubmit}>
              <h3 id="mt" className="d">
                Mesaj yaz
              </h3>
              <label className="sm" htmlFor="me">
                E-poçt ünvanın
              </label>
              <input
                ref={emailRef}
                id="me"
                type="email"
                required
                placeholder="ad@mail.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label className="sm" htmlFor="mm">
                Mesajın
              </label>
              <textarea
                id="mm"
                rows={5}
                required
                placeholder="Mesajını bura yaz..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button className="pill on" type="submit">
                Göndər →
              </button>
            </form>
          ) : (
            <div id="ok">
              <h3 className="d">Təşəkkürlər!</h3>
              <p>
                Mesajın poçt proqramında hazırdır. Orada “Göndər” düyməsinə
                bas.
              </p>
              <button
                className="pill"
                id="mc2"
                type="button"
                onClick={handleCloseContact}
              >
                Bağla
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        className={`md${certSrc ? ' open' : ''}`}
        id="lb"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseCert()
        }}
      >
        <button
          type="button"
          className="x"
          id="lx"
          aria-label="Bağla"
          onClick={onCloseCert}
        >
          ×
        </button>
        {certSrc && onSelectCert && (
          <>
            <button
              type="button"
              className="lb-nav lb-prev"
              aria-label="Əvvəlki sertifikat"
              onClick={() =>
                onSelectCert((certIndex - 1 + CERT_IMAGES.length) % CERT_IMAGES.length)
              }
            >
              ‹
            </button>
            <button
              type="button"
              className="lb-nav lb-next"
              aria-label="Növbəti sertifikat"
              onClick={() => onSelectCert((certIndex + 1) % CERT_IMAGES.length)}
            >
              ›
            </button>
          </>
        )}
        {certSrc && (
          <img
            id="li"
            src={certSrc}
            alt="Sertifikat"
            style={{
              maxWidth: '92vw',
              maxHeight: '88vh',
              borderRadius: '12px',
            }}
          />
        )}
      </div>
    </>
  )
}

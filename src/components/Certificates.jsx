import { useEffect, useRef } from 'react'

const CERT_ASSETS = [
  { src: '/assets/cert-boostcamp-frontend.jpg', delay: '0.0s' },
  { src: '/assets/cert-boostcamp-uxui.jpg', delay: '0.1s' },
  { src: '/assets/cert-hackerrank-css-basic.jpg', delay: '0.2s' },
]

export default function Certificates({ onOpenCert, t }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const targets = el.querySelectorAll('.rv')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 },
    )

    targets.forEach((target) => io.observe(target))
    return () => io.disconnect()
  }, [])

  return (
    <section className="p" id="certs" style={{ paddingTop: 0 }} ref={sectionRef}>
      <div className="sm">{t.label}</div>
      <div className="certs">
        {CERT_ASSETS.map((asset, index) => {
          const cert = t.items[index]
          return (
            <button
              key={asset.src}
              type="button"
              className="cert rv"
              style={{ '--d': asset.delay }}
              data-i={index}
              onClick={() => onOpenCert?.(index)}
            >
              <img src={asset.src} alt={cert.alt} />
              <div>
                <h3>{cert.title}</h3>
                <div className="sm">{cert.subtitle}</div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

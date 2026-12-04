import { useEffect, useRef } from 'react'

const CERTIFICATES = [
  {
    src: '/assets/cert-boostcamp-frontend.jpg',
    alt: 'Frontend sertifikatı',
    title: 'Frontend',
    subtitle: 'BoostCamp 9.0 · BEU ICT Lab · fərqlənmə',
    delay: '0.0s',
  },
  {
    src: '/assets/cert-boostcamp-uxui.jpg',
    alt: 'UX/UI Design sertifikatı',
    title: 'UX/UI Design',
    subtitle: 'BoostCamp 9.0 · BEU ICT Lab · fərqlənmə',
    delay: '0.1s',
  },
  {
    src: '/assets/cert-hackerrank-css-basic.jpg',
    alt: 'CSS (Basic) sertifikatı',
    title: 'CSS (Basic)',
    subtitle: 'HackerRank',
    delay: '0.2s',
  },
]

export default function Certificates({ onOpenCert }) {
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
      <div className="sm">Sertifikatlar</div>
      <div className="certs">
        {CERTIFICATES.map((cert, index) => (
          <button
            key={cert.src}
            type="button"
            className="cert rv"
            style={{ '--d': cert.delay }}
            data-i={index}
            onClick={() => onOpenCert?.(index)}
          >
            <img src={cert.src} alt={cert.alt} />
            <div>
              <h3>{cert.title}</h3>
              <div className="sm">{cert.subtitle}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'

export default function About({ t }) {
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
    <section className="p" id="about" ref={sectionRef}>
      <div className="ab">
        <div></div>
        <p className="rv">
          {t.p1Before}<em>{t.p1Em1}</em>{t.p1Middle}<em>{t.p1Em2}</em>{t.p1After}
        </p>
      </div>
      <div className="ab" style={{ marginTop: '12vh' }}>
        <div className="rv">
          <a
            href="/assets/Nihad-Cabrayilov-CV.pdf"
            download="Nihad-Cabrayilov-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pill"
            id="cv"
          >
            {t.cv}
          </a>
        </div>
        <p className="rv">
          {t.p2Before}<em>{t.p2Em}</em>{t.p2After}
        </p>
      </div>
    </section>
  )
}

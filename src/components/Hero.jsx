import { useEffect, useRef } from 'react'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const range = (p, a, b) => clamp((p - a) / (b - a))

export default function Hero() {
  const heroRef = useRef(null)
  const h1Ref = useRef(null)
  const helloRef = useRef(null)
  const portraitRef = useRef(null)
  const tagsRef = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = () => {
      const hero = heroRef.current
      if (!hero) return

      if (reduced || window.innerWidth <= 760) {
        if (h1Ref.current) {
          h1Ref.current.style.transform = ''
          h1Ref.current.style.opacity = '1'
        }
        if (helloRef.current) helloRef.current.style.opacity = '1'
        tagsRef.current.forEach((tag) => {
          if (tag) tag.style.opacity = '1'
        })
        if (portraitRef.current) portraitRef.current.style.opacity = '0.75'
        return
      }

      const r = hero.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight))
      const f = 1 - range(p, 0.35, 0.65)

      if (h1Ref.current) {
        h1Ref.current.style.transform = `translateY(${-p * 10}vh) scale(${1 + p * 0.3})`
        h1Ref.current.style.opacity = f
      }
      if (helloRef.current) {
        helloRef.current.style.opacity = f
      }
      tagsRef.current.forEach((tag) => {
        if (tag) tag.style.opacity = f
      })
      if (portraitRef.current) {
        portraitRef.current.style.opacity = 0.55 + 0.45 * range(p, 0.3, 0.65)
      }
    }

    tick()
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    return () => {
      window.removeEventListener('scroll', tick)
      window.removeEventListener('resize', tick)
    }
  }, [])

  return (
    <section id="hero" ref={heroRef}>
      <div className="st">
        <div className="hin">
          <img
            ref={portraitRef}
            className="portrait"
            src="/assets/portrait.png"
            alt="Nihad Cəbrayılov"
          />
          <div ref={helloRef} className="hello">
            Salam, mən <b>Nihad Cəbrayılov</b>
          </div>
          <h1 ref={h1Ref}>
            <span className="w" style={{ animationDelay: '.2s' }}>Frontend</span>
            <br />
            <span className="w" style={{ animationDelay: '.5s' }}>Developer</span>
          </h1>
          <div
            ref={(el) => { tagsRef.current[0] = el }}
            className="tag"
            style={{ background: 'var(--y)', right: '12vw', top: '30vh' }}
          >
            React developer
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M1 1l9 5-4 1.5L4.5 12z" fill="#F7DF1E" />
            </svg>
          </div>
          <div
            ref={(el) => { tagsRef.current[1] = el }}
            className="tag"
            style={{ background: 'var(--o)', left: '8vw', bottom: '24vh' }}
          >
            HTML / CSS / JS
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M1 1l9 5-4 1.5L4.5 12z" fill="#FF8A1F" />
            </svg>
          </div>
          <div
            ref={(el) => { tagsRef.current[2] = el }}
            className="tag"
            style={{ background: 'var(--c)', right: '9vw', bottom: '16vh' }}
          >
            UX / UI
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M1 1l9 5-4 1.5L4.5 12z" fill="#FFF1B8" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

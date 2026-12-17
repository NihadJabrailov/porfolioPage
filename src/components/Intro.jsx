import { useEffect, useRef } from 'react'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const range = (p, a, b) => clamp((p - a) / (b - a))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const lerp = (a, b, t) => a + (b - a) * t

const CARDS = [
  { label: 'E-commerce Product Page', img: '/assets/screen-ecommerce.png', bg: 'var(--y)', x: 0, y: 0.04, r: -8 },
  { label: 'Age Calculator App', img: '/assets/screen-age-calculator.png', bg: 'var(--o)', x: 0.1, y: 0, r: 0 },
  { label: 'Newsletter Sign-up Form', img: '/assets/screen-newsletter.png', bg: 'var(--c)', x: 0.2, y: 0.06, r: 8 },
]

export default function Intro() {
  const sectionRef = useRef(null)
  const leadRef = useRef(null)
  const svcRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = () => {
      const el = sectionRef.current
      if (!el) return

      const W = window.innerWidth
      const H = window.innerHeight

      if (reduced || W <= 760) {
        if (leadRef.current) {
          leadRef.current.style.opacity = '1'
          leadRef.current.style.transform = ''
        }
        cardRefs.current.forEach((cardEl) => {
          if (cardEl) cardEl.style.transform = ''
        })
        if (svcRef.current) {
          svcRef.current.style.opacity = '1'
        }
        return
      }

      const rect = el.getBoundingClientRect()
      const p = clamp(-rect.top / Math.max(1, rect.height - H))

      const leadEl = leadRef.current
      if (leadEl) {
        const leadProgress = easeOut(range(p, 0.05, 0.25))
        leadEl.style.opacity = leadProgress
        leadEl.style.transform = `translateY(${(1 - leadProgress) * 30}px)`
      }

      cardRefs.current.forEach((cardEl, i) => {
        if (!cardEl) return
        const { x, y, r } = CARDS[i]
        const e = easeOut(range(p, 0.02 + i * 0.06, 0.42 + i * 0.06))
        const u = easeOut(range(p, 0.62, 0.98))
        const tx = lerp(0.75 * W, x * W, e) + u * 0.3 * W
        const ty = lerp(0.7 * H, y * H, e) - u * 1.1 * H
        cardEl.style.transform = `translate(${tx}px,${ty}px) rotate(${r * e}deg)`
      })

      if (svcRef.current) {
        svcRef.current.style.opacity = range(p, 0.72, 0.95)
      }
    }

    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    tick()

    return () => {
      window.removeEventListener('scroll', tick)
      window.removeEventListener('resize', tick)
    }
  }, [])

  return (
    <section id="intro" ref={sectionRef}>
      <div className="st">
        <div className="g2">
          <p className="lead" ref={leadRef}>
            Mobil və veb üçün <em>sadə</em>, funksional və vizual cəhətdən cəlb edici interfeyslər yaradıram.
          </p>
          <div className="fan">
            {CARDS.map((card, i) => (
              <div
                key={card.label}
                className="fc"
                style={{ background: card.bg }}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
              >
                <img src={card.img} alt={card.label} loading="lazy" />
              </div>
            ))}
          </div>
          <div className="svc" ref={svcRef}>
            <div>Sizə kömək edə bilərəm:</div>
            <div>Veb &amp; mobil / Frontend inkişaf /</div>
            <div>UI icrası / Responsiv dizayn</div>
          </div>
        </div>
      </div>
    </section>
  )
}

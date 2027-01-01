import { useEffect, useRef } from 'react'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const range = (p, a, b) => clamp((p - a) / (b - a))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

const PROJECTS = [
  {
    key: 'ecommerce',
    title: 'E-commerce Product Page',
    tech: 'HTML · CSS · JavaScript',
    img: '/assets/work-ecommerce.png',
    bg: 'var(--y)',
    fg: 'var(--accent-tx)',
    github: 'https://github.com/NihadJabrailov/E-commerce-product-page',
    live: null,
  },
  {
    key: 'ageCalc',
    title: 'Age Calculator App',
    tech: 'HTML5 · CSS Grid · JavaScript ES6',
    img: '/assets/work-age-calculator.png',
    bg: 'var(--sf)',
    fg: 'var(--tx)',
    github: 'https://github.com/NihadJabrailov/Age-Calculator-App',
    live: 'https://age-calculator-app-sigma-seven.vercel.app',
  },
  {
    key: 'newsletter',
    title: 'Newsletter Sign-up Form',
    tech: 'HTML · CSS · JavaScript',
    img: '/assets/work-newsletter.png',
    bg: 'var(--o)',
    fg: 'var(--accent-tx)',
    github: 'https://github.com/NihadJabrailov/Newsletter-sign-up-form-with-success-message',
    live: 'https://sign-up-form-chi-three.vercel.app',
  },
]

export default function Works({ t }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const tick = () => {
      const el = sectionRef.current
      const track = trackRef.current
      if (!el || !track) return

      const W = window.innerWidth
      const H = window.innerHeight
      const rect = el.getBoundingClientRect()
      const p = clamp(-rect.top / Math.max(1, rect.height - H))
      const maxScroll = Math.max(0, track.scrollWidth - W)
      const tx = -easeOut(range(p, 0.04, 0.96)) * maxScroll
      track.style.transform = `translateX(${tx}px)`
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
    <section id="works" ref={sectionRef}>
      <div className="st">
        <div className="sm wl">{t.label}</div>
        <div className="wh">
          {t.heading}<i aria-hidden="true">{t.heading}</i>
        </div>
        <div className="track" ref={trackRef}>
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="wc"
              style={{ background: project.bg, color: project.fg }}
            >
              <div className="t" style={{ color: project.fg }}>
                {project.tech}
              </div>
              <div className="wimg">
                <img src={project.img} alt={project.title} loading="lazy" />
              </div>
              <div className="ds">
                {t.descriptions[project.key]}
                {project.live && (
                  <a
                    className="lv"
                    href={project.live}
                    target="_blank"
                    rel="noopener"
                  >
                    {t.liveSite}
                  </a>
                )}
              </div>
              <div className="n">
                <span>{project.title}</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${project.title} — GitHub`}
                >
                  ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

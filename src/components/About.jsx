import { useEffect, useRef } from 'react'

export default function About() {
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
          Bakı Mühəndislik Universitetində <em>Mexatronika və Robototexnika</em> mühəndisliyi üzrə oxuyuram. HTML, CSS, JavaScript və React ilə <em>sadə, sürətli və başa düşülən</em> veb səhifələr yaradıram.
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
            CV yüklə ↓
          </a>
        </div>
        <p className="rv">
          Aliyevspace Academy-də <em>Frontend Development</em> kursunu keçmişəm, UX/UI üçün Figma ilə işləyirəm. Bacarıqlarım: HTML, CSS, JavaScript, React, Bootstrap, Tailwind CSS və Git.
        </p>
      </div>
    </section>
  )
}

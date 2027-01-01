import { useEffect, useRef, useState } from 'react'

export default function Process({ t }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const listRef = useRef(null)

  useEffect(() => {
    const container = listRef.current
    if (!container) return

    const rows = Array.from(container.querySelectorAll('.pr'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = rows.indexOf(entry.target)
            if (idx !== -1) setActiveIndex(idx)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )

    rows.forEach((row) => io.observe(row))
    return () => io.disconnect()
  }, [])

  return (
    <section className="p" id="process" style={{ paddingTop: 0 }}>
      <div className="two">
        <div className="sm">{t.label}</div>
        <div id="pl" ref={listRef}>
          {t.steps.map((step, index) => (
            <div
              key={index}
              className={`pr${activeIndex === index ? ' on' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <h3>{step.title}</h3>
              <div>
                {step.lines[0]}
                <br />
                {step.lines[1]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

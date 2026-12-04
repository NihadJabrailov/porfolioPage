import { useEffect, useRef, useState } from 'react'

const PROCESS_STEPS = [
  {
    title: 'Araşdırma',
    lines: ['Tələblər /', 'Məqsəd və istifadəçi'],
  },
  {
    title: 'Planlama',
    lines: ['Struktur /', 'Komponentlər'],
  },
  {
    title: 'Kodlama',
    lines: ['React / Tailwind /', 'Təmiz kod'],
  },
  {
    title: 'Təhvil',
    lines: ['Test /', 'Optimallaşdırma'],
  },
]

export default function Process() {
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
        <div className="sm">İş prosesim</div>
        <div id="pl" ref={listRef}>
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.title}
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

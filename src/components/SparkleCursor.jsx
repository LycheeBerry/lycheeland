import { useEffect, useState } from 'react'

const glyphs = ['✦', '✧', '⋆', '♡']
const tints = ['#ff8fc1', '#a9dcff', '#c9b6ff', '#ffd166']

// Leaves a short trail of twinkling sparkles behind the pointer.
export default function SparkleCursor() {
  const [sparks, setSparks] = useState([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let last = 0
    const onMove = (e) => {
      const now = performance.now()
      if (now - last < 45) return
      last = now
      const id = now
      setSparks((s) => [...s.slice(-14), {
        id, x: e.clientX, y: e.clientY,
        glyph: glyphs[id % glyphs.length], color: tints[Math.floor(Math.random() * tints.length)],
      }])
      setTimeout(() => setSparks((s) => s.filter((p) => p.id !== id)), 700)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="absolute text-sm"
          style={{ left: s.x, top: s.y, color: s.color, animation: 'twinkle 0.7s ease-out forwards' }}
        >
          {s.glyph}
        </span>
      ))}
    </div>
  )
}

import { useRef, useState } from 'react'

// A sticker you can pick up and drop anywhere inside its positioned parent.
export default function DraggableSticker({ start, children, className = '' }) {
  const [pos, setPos] = useState(start) // percentages of the parent box
  const [held, setHeld] = useState(false)
  const ref = useRef(null)

  const move = (e) => {
    if (!held) return
    const box = ref.current.parentElement.getBoundingClientRect()
    const clamp = (v) => Math.min(95, Math.max(5, v))
    setPos({
      x: clamp(((e.clientX - box.left) / box.width) * 100),
      y: clamp(((e.clientY - box.top) / box.height) * 100),
    })
  }

  return (
    <div
      ref={ref}
      onPointerDown={(e) => { ref.current.setPointerCapture(e.pointerId); setHeld(true) }}
      onPointerMove={move}
      onPointerUp={() => setHeld(false)}
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      className={`absolute -translate-x-1/2 -translate-y-1/2 touch-none select-none transition-transform ${held ? 'z-10 scale-125 cursor-grabbing' : 'cursor-grab hover:scale-110'} ${className}`}
    >
      {children}
    </div>
  )
}

import { useEffect, useState } from 'react'

const TYPE_MS = 32 // per letter
const HOLD_MS = 3800 // stays this long after the last letter, then fades away on its own

// Lychette's speech bubble: types the line out like she's talking, then fades away by itself.
// Give it a new `text` (or bump `id`) to say something again. `onTalking(true|false)` drives her lip-sync.
export default function SpeechBubble({ text, id, onTalking, className = '' }) {
  const [shown, setShown] = useState(0)
  const [phase, setPhase] = useState('typing') // typing | holding | fading | gone

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    setShown(reduce ? text.length : 0)
    setPhase('typing')
    onTalking?.(true)
    let i = reduce ? text.length : 0
    const tick = setInterval(() => {
      i += 1
      setShown(i)
      if (i >= text.length) {
        clearInterval(tick)
        onTalking?.(false)
        setPhase('holding')
      }
    }, TYPE_MS)
    return () => { clearInterval(tick); onTalking?.(false) }
  }, [text, id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase === 'holding') { const t = setTimeout(() => setPhase('fading'), HOLD_MS); return () => clearTimeout(t) }
    if (phase === 'fading') { const t = setTimeout(() => setPhase('gone'), 450); return () => clearTimeout(t) }
  }, [phase])

  if (phase === 'gone') return null
  return (
    <p
      role="status"
      aria-label={text}
      className={`pointer-events-none absolute w-[165px] rounded-2xl border-[3px] border-ink bg-white px-3 py-2 text-sm leading-snug shadow-[3px_3px_0_#5a3d7a33] transition-[opacity,transform] duration-400 ${phase === 'fading' ? 'scale-90 opacity-0' : 'animate-pop'} ${className}`}
    >
      <span aria-hidden>{text.slice(0, shown)}</span>
      {/* invisible rest of the line keeps the bubble from resizing while it types */}
      <span aria-hidden className="invisible">{text.slice(shown)}</span>
      <span aria-hidden className="absolute -right-[11px] top-4 size-4 rotate-45 border-r-[3px] border-t-[3px] border-ink bg-white" />
    </p>
  )
}

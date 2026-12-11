import { useEffect, useRef, useState } from 'react'
import LychetteSprite from './LychetteSprite'

const tips = [
  'Hiii! I’m Lychette, welcome to Lychee Land! ♡',
  'Click a shop to peek inside!',
  'Psst… slide the game menu to see every room ✦',
  'Drag the stickers around, they’re yours to play with!',
  'Dolltopia is where the dress-up magic happens ♡',
  'Every room has a hotspot that takes you to the real site!',
  'Sparkles follow your cursor… try wiggling it ✧',
]

const GAP = 12 // px kept between Lychette and anything she dodges

// Lychee Land's floating mascot. Pinned bottom-right on every page, bobs gently,
// and shows a speech bubble on hover (or tap, which also cycles to the next tip).
// Elements marked `data-mascot-avoid` are never covered: she floats up above them,
// or tucks into the corner and peeks out if there's no room.
export default function Lychette() {
  const [tip, setTip] = useState(0)
  const [open, setOpen] = useState(true) // greet on arrival
  const [hover, setHover] = useState(false)
  const [act, setAct] = useState('wave') // pose being acted out; null = idle puppet. Waves hello on arrival.
  const [taps, setTaps] = useState(0)
  const [dodge, setDodge] = useState({ lift: 0, tucked: false })
  const box = useRef(null)
  const dodgeRef = useRef(dodge)

  // The bubble (greeting or tapped tip) fades away after a few seconds.
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setOpen(false), 6000)
    return () => clearTimeout(t)
  }, [open, tip])

  useEffect(() => {
    let frame
    const measure = () => {
      frame = 0
      const el = box.current
      if (!el) return
      // offset* ignore the transform, so this is her resting spot even mid-animation
      const me = { left: el.offsetLeft, right: el.offsetLeft + el.offsetWidth }
      const base = el.offsetTop + el.offsetHeight
      const top = el.offsetTop
      let lift = 0
      for (const a of document.querySelectorAll('[data-mascot-avoid]')) {
        const r = a.getBoundingClientRect()
        const overlapsX = r.left < me.right && r.right > me.left
        if (overlapsX && r.top < base && r.bottom > top) lift = Math.max(lift, base - r.top + GAP)
      }
      const tucked = top - lift < 72
      const next = { lift: tucked ? 0 : lift, tucked }
      if (next.lift !== dodgeRef.current.lift || next.tucked !== dodgeRef.current.tucked) {
        dodgeRef.current = next
        setDodge(next)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
    }
  }, [])

  const talk = () => {
    setTip((t) => (t + 1) % tips.length || 1) // tip 0 is the hello, so skip it after the first time
    setOpen(true)
    setTaps((n) => n + 1)
  }

  // Wave hello on arrival; each tap = a little leap, then the wand comes out while she gives a tip.
  useEffect(() => {
    if (!taps) {
      const t = setTimeout(() => setAct(null), 2600)
      return () => clearTimeout(t)
    }
    setAct('leap')
    const a = setTimeout(() => setAct('magic'), 650)
    const b = setTimeout(() => setAct(null), 3400)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [taps])
  const pose = act || (hover ? 'wave' : null)
  const showBubble = (open || hover) && !dodge.tucked

  return (
    <div
      ref={box}
      className="fixed bottom-3 right-2 z-30 transition-transform duration-500 ease-out sm:right-4"
      style={{ transform: dodge.tucked ? 'translateX(62%)' : `translateY(${-dodge.lift}px)` }}
    >
      {showBubble && (
        <p
          role="status"
          className="absolute bottom-[101%] right-[30%] w-44 animate-pop lg:w-60 rounded-2xl border-[3px] border-ink bg-[#ffe3ef] px-3 py-2 font-round text-sm leading-snug shadow-[4px_5px_0_#5a3d7a33] sm:w-52 sm:text-base"
        >
          {tips[tip]}
          {/* little tail pointing at her */}
          <span className="absolute -bottom-[11px] right-5 size-4 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-[#ffe3ef]" />
        </p>
      )}
      <button
        type="button"
        onClick={talk}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-label="Lychette, the Lychee Land fairy. Tap for a tip!"
        className="relative block cursor-pointer rounded-full transition-transform hover:scale-105 hover:[--flap:0.3s] active:scale-95 focus-visible:outline-4 focus-visible:outline-[#ffd166]"
      >
        <div className="animate-float drop-shadow-[3px_6px_6px_#5a3d7a55]">
          <LychetteSprite pose={pose} className="w-[104px] sm:w-[128px] lg:w-[166px]" />
        </div>
        <span aria-hidden className="animate-float-shadow absolute -bottom-1 left-1/2 h-2 w-3/5 -translate-x-1/2 rounded-[50%] bg-ink/25 blur-[2px]" />
      </button>
    </div>
  )
}

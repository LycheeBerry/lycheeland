import { useEffect, useRef, useState } from 'react'
import LychetteSprite from './LychetteSprite'

// Rotating Y2K loading phrases
const LOADING_PHRASES = [
  'Waking up Lychette...',
  'Fluffing the tulle...',
  'Polishing the pixels...',
  'Threading the needle...',
  'Gathering sweet lychees...',
  'Sprinkling fairy dust...',
]

const MIN_MS = 2000 // the loader always shows for at least this long
const MAX_MS = 12000 // slow network? stop waiting on assets after this and let people in
const BURST_MS = 600
const FADE_MS = 700

// Little lychee that rides the end of the progress bar (same drawing as the favicon).
export function LycheeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 6c2-4 6-4 8-2-3 0-5 1-7 3" fill="#7ccf8a" />
      <circle cx="16" cy="18" r="11" fill="#ff7aa8" />
      <circle cx="12" cy="14" r="3" fill="#ffd0e0" />
      <g fill="#e04f85">
        <circle cx="19" cy="15" r="1.2" />
        <circle cx="15" cy="21" r="1.2" />
        <circle cx="21" cy="22" r="1.2" />
        <circle cx="10" cy="20" r="1.2" />
      </g>
    </svg>
  )
}

const loadImage = (src) =>
  new Promise((done) => {
    const img = new Image()
    img.onload = img.onerror = done // a broken image shouldn't trap anyone on the loader
    img.src = src
  })

// Sparkles that drift off the tip of Lychette's wand (positions in % of her stage).
const TRAIL = [
  [12, 8, 0, '✦'], [6, 18, 0.4, '✧'], [16, 24, 0.8, '✦'], [4, 32, 1.2, '✧'], [14, 40, 1.6, '✦'],
]
// Sparkle burst when you press Enter: 12 stars flying outward.
const BURST = Array.from({ length: 12 }, (_, i) => i * 30)

// Full-screen Y2K loader. Preloads `assets` (image URLs: import them, or use /public paths),
// shows for at least MIN_MS, then offers a glossy Enter bubble. Enter = sparkle burst, fade out,
// then onComplete(). Progress is the slower of "assets loaded" and "time since start / MIN_MS",
// so the bar fills smoothly and 100% really means both are done.
export default function LoadingScreen({ assets = [], onComplete }) {
  const [progress, setProgress] = useState(0)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [stage, setStage] = useState('loading') // loading -> ready -> burst -> exiting
  const enterRef = useRef(null)
  // Read the props once so a parent re-render (new array, new callback) never restarts loading.
  const initial = useRef({ assets, onComplete })

  // 1. Cycle cute loading phrases
  useEffect(() => {
    const t = setInterval(() => setPhraseIndex((i) => (i + 1) % LOADING_PHRASES.length), 1800)
    return () => clearInterval(t)
  }, [])

  // 2. Preload assets (+ web fonts) and tick the bar until both loading and MIN_MS are done
  useEffect(() => {
    const list = initial.current.assets
    const total = list.length + 1 // +1 for fonts
    let loaded = 0
    const bump = () => loaded++
    list.forEach((src) => loadImage(src).then(bump))
    ;(document.fonts?.ready ?? Promise.resolve()).then(bump)

    const start = performance.now()
    const tick = setInterval(() => {
      const elapsed = performance.now() - start
      const ratio = elapsed > MAX_MS ? 1 : Math.min(loaded / total, elapsed / MIN_MS)
      const pct = Math.round(ratio * 100)
      setProgress((p) => Math.max(p, pct))
      if (pct >= 100) {
        clearInterval(tick)
        setStage('ready')
      }
    }, 50)
    return () => clearInterval(tick)
  }, [])

  // Put keyboard focus on Enter as soon as it appears
  useEffect(() => {
    if (stage === 'ready') enterRef.current?.focus()
  }, [stage])

  // 3. Enter -> sparkle burst -> fade out -> onComplete
  useEffect(() => {
    if (stage === 'burst') {
      const t = setTimeout(() => setStage('exiting'), BURST_MS)
      return () => clearTimeout(t)
    }
    if (stage === 'exiting') {
      const t = setTimeout(() => initial.current.onComplete?.(), FADE_MS)
      return () => clearTimeout(t)
    }
  }, [stage])

  const ready = stage !== 'loading'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading Lychee Land"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 select-none transition-opacity duration-700 ease-in-out motion-reduce:duration-200 ${
        stage === 'exiting' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ background: 'linear-gradient(135deg, #ffd1dc 0%, #e0c3fc 50%, #bde0fe 100%)' }}
    >
      {/* Faint retro pixel grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Floating sparkles background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden text-white [text-shadow:0_0_6px_#ff8fc1]">
        <span className="absolute top-[12%] left-[14%] text-3xl motion-safe:animate-twinkle-slow">✦</span>
        <span className="absolute top-[22%] right-[18%] text-2xl motion-safe:animate-twinkle-slow [animation-delay:0.8s]">✧</span>
        <span className="absolute bottom-[18%] left-[22%] text-4xl motion-safe:animate-twinkle-slow [animation-delay:1.6s]">★</span>
        <span className="absolute right-[12%] bottom-[26%] text-2xl motion-safe:animate-twinkle-slow [animation-delay:0.4s]">✧</span>
        <span className="absolute top-[48%] left-[6%] text-xl motion-safe:animate-twinkle-slow [animation-delay:1.2s]">✦</span>
      </div>

      {/* Central retro window */}
      <div className="relative my-auto flex w-full max-w-md flex-col items-center rounded-3xl border-4 border-white bg-white/70 p-5 text-center shadow-[0_0_0_3px_#ffb3d6,0_12px_36px_rgba(255,143,193,0.5),inset_0_2px_4px_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-7">
        {/* Title bar */}
        <div className="mb-1 flex w-full items-center justify-between border-b-2 border-blush pb-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="inline-block size-3.5 rounded-full border border-white bg-bubblegum shadow-sm" />
            <span className="inline-block size-3.5 rounded-full border border-white bg-[#ffd166] shadow-sm" />
            <span className="inline-block size-3.5 rounded-full border border-white bg-babyblue shadow-sm" />
          </div>
          <span className="font-pixel text-xs tracking-wider text-bubblegum uppercase">★ Lychee Land OS ★</span>
          <div className="w-12" />
        </div>

        {/* Bubbly logo */}
        <h1 className="my-1 font-round text-5xl font-extrabold text-white [-webkit-text-stroke:3px_var(--color-berry)] [paint-order:stroke] [text-shadow:0_5px_0_var(--color-bubblegum)] sm:text-6xl">
          Lychee Land
        </h1>

        {/* Floating Lychette casting a spell */}
        <div className="relative my-1 h-52 sm:h-64">
          <div aria-hidden className="absolute inset-x-2 inset-y-6 rounded-full bg-bubblegum/30 blur-2xl motion-safe:animate-pulse" />
          <div className="relative h-full motion-safe:animate-float">
            <LychetteSprite pose="magic" className="h-full drop-shadow-[0_6px_16px_rgba(214,51,122,0.3)]" />
            <div aria-hidden className="absolute inset-0 motion-reduce:hidden">
              {TRAIL.map(([x, y, d, s], i) => (
                <span
                  key={i}
                  className="absolute animate-trail text-lg text-[#ffd166] [text-shadow:0_0_5px_#ff8fc1]"
                  style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <span className="sr-only">Lychette the lychee fairy, waving her wand</span>
        </div>

        {/* Candy pill progress bar */}
        <div className="mt-1 w-full">
          <div
            role="progressbar"
            aria-label="Loading"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="relative h-7 w-full rounded-full border-2 border-bubblegum bg-white/90 p-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]"
          >
            <div
              className="relative h-full min-w-4 rounded-full bg-gradient-to-r from-[#ffb3d6] via-bubblegum to-[#ff6fa8] shadow-[0_2px_8px_rgba(255,105,180,0.5)] transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-x-1 top-0.5 h-1/3 rounded-full bg-white/50" />
              {/* Lychee riding the end of the bar */}
              <div className="absolute top-1/2 -right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full border-2 border-bubblegum bg-white shadow-md">
                <LycheeIcon className="size-6 motion-safe:animate-spin-slow" />
              </div>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-xs font-bold text-berry">
            <span className="font-pixel text-sm">{progress}% loaded</span>
            <span aria-hidden>♡</span>
          </div>
        </div>

        {/* Rotating phrases */}
        <p key={phraseIndex} aria-live="polite" className="mt-1 h-5 animate-phrase text-sm font-semibold tracking-wide text-ink/80">
          {ready ? 'All ready! ♡' : LOADING_PHRASES[phraseIndex]}
        </p>

        {/* Enter bubble (appears at 100%) */}
        <div className="mt-3 flex h-14 items-center justify-center">
          {ready && (
            <button
              ref={enterRef}
              onClick={() => stage === 'ready' && setStage('burst')}
              className="gloss relative cursor-pointer rounded-full border-[3px] border-white bg-gradient-to-b from-[#ffb3d6] to-bubblegum px-8 py-2.5 font-round text-lg font-extrabold text-white shadow-[0_0_0_2px_var(--color-berry),0_6px_20px_rgba(255,105,180,0.6)] [text-shadow:1px_2px_0_#d6337a99] transition-transform duration-200 hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#ffd166] active:scale-95 animate-pop motion-safe:[animation:pop-in_0.25s_ease-out,bob_2.4s_ease-in-out_0.25s_infinite] sm:text-xl"
            >
              Enter Lychee Land ✧
            </button>
          )}
        </div>

        {/* Sparkle burst */}
        {(stage === 'burst' || stage === 'exiting') && (
          <div aria-hidden className="pointer-events-none absolute bottom-10 left-1/2 motion-reduce:hidden">
            {BURST.map((deg, i) => (
              <span
                key={deg}
                className="absolute -translate-1/2 animate-burst text-4xl [text-shadow:0_0_8px_#fff,0_0_14px_#fff]"
                style={{ '--deg': `${deg}deg`, color: ['#ff8fc1', '#ffd166', '#c9b6ff', '#a9dcff'][i % 4] }}
              >
                {i % 3 ? '✦' : '♡'}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

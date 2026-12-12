import { useEffect, useRef } from 'react'

// Lychette as a Flash-style puppet, built from Leeann's fairy_animation_kit.
// Every file in public/lychette/ shares the same 455x640 stage, so layers just stack.
//
// Motion comes from a small physics rig (requestAnimationFrame, no re-renders):
// - the whole fairy drifts on layered sine waves, so the float never visibly loops
// - wings beat with a fast downstroke and slower upstroke; the beat rate wanders and
//   speeds up in little flurries, motion-blur ghosts trail the wings, and each
//   downstroke gives the body a tiny lift
// - head and pigtails are springs that lag behind the body (follow-through)
// - blinks come at random intervals, sometimes as a double blink
// - switching pose crossfades with a small springy squash
//
// `pose` crossfades to a full-body pose drawing (see POSES). `talking` lip-syncs the idle face.
// 'point' is mirrored so she points left, into the page, from her corner.
export const POSES = ['wave', 'magic', 'leap', 'excited', 'point', 'think']

const Img = ({ name, className = '', style, imgRef }) => (
  <img
    ref={imgRef}
    src={`/lychette/${name}.webp`}
    alt=""
    draggable="false"
    className={`absolute inset-0 size-full max-w-none select-none ${className}`}
    style={style}
  />
)

// Pivots in % of the stage (wings/head from the kit's rig.json, pigtails measured).
const ORIGIN = {
  wingL: '53.3% 33.3%', wingR: '54.7% 33.3%', head: '51.2% 25.4%',
  tailL: '36.8% 29.6%', tailR: '69.2% 29.6%',
}
const sparkles = [[6, 4, 0], [20, 2, 0.35], [2, 16, 0.7], [16, 18, 1.05], [10, 28, 0.5], [24, 10, 0.85]]

// Damped spring step: pulls s.x toward target.
const spring = (s, target, k, c, dt) => {
  s.v += (k * (target - s.x) - c * s.v) * dt
  s.x += s.v * dt
}
const ease = (x) => x * x * (3 - 2 * x)
// 0 = wings spread, 1 = swept back. Quick sweep, slightly slower return, then a beat held open.
const fold = (p) => (p < 0.3 ? ease(p / 0.3) : p < 0.68 ? 1 - ease((p - 0.3) / 0.38) : 0)
const wing = (p, side) => {
  const f = fold(p)
  return `perspective(500px) rotateY(${side * (6 + f * 50)}deg) rotateZ(${side * (f * 6 - 2)}deg)`
}

export default function LychetteSprite({ pose, talking, excited = false, className = '' }) {
  const r = useRef({}).current // element refs
  const set = (name) => (el) => { r[name] = el }
  const state = useRef({ pop: { x: 0, v: 0 }, excited: false }).current
  state.excited = excited || pose === 'leap' || pose === 'excited'

  // A pose change gives a little squash-and-stretch kick.
  useEffect(() => { state.pop.v -= 1.4 }, [pose, state])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const head = { x: 0, v: 0 }, tailL = { x: 0, v: 0 }, tailR = { x: 0, v: 0 }
    let raf, last = performance.now(), t = Math.random() * 100, phase = 0, flap = 2.6
    let prevX = null, nextBlink = t + 1.5, blinkEnd = 0, doubleBlink = false

    const frame = (now) => {
      const dt = Math.max(0.001, Math.min(0.05, (now - last) / 1000))
      last = now; t += dt

      // wings: wandering beat rate with occasional flurries
      const flurry = Math.pow(Math.max(0, Math.sin(t * 0.27 + 2)), 6)
      const targetHz = 2.3 + 1.9 * flurry + 0.35 * Math.sin(t * 1.9) + (state.excited ? 2.2 : 0)
      flap += (targetHz - flap) * Math.min(1, dt * 3)
      phase = (phase + flap * dt) % 1
      const f = fold(phase)
      if (r.wingL) {
        r.wingL.style.transform = wing(phase, 1)
        r.wingR.style.transform = wing((phase + 0.03) % 1, -1)
        const ghost = (phase + 0.92) % 1
        r.ghostL.style.transform = wing(ghost, 1)
        r.ghostR.style.transform = wing((ghost + 0.03) % 1, -1)
        r.ghostL.style.opacity = r.ghostR.style.opacity = Math.min(0.45, 0.1 + flap * 0.05)
      }

      // body drift: layered sines never line up the same way twice (values in % / deg)
      const y = Math.sin(t * 1.55) * 1.0 + Math.sin(t * 0.71 + 1.3) * 0.5 - f * 0.35
      const x = Math.sin(t * 0.37) * 1.1 + Math.sin(t * 1.09 + 0.5) * 0.4
      const rot = Math.sin(t * 0.52 + 0.3) * 1.4 + Math.sin(t * 1.31) * 0.5
      const vx = prevX === null ? 0 : (x - prevX) / dt
      prevX = x

      spring(state.pop, 0, 140, 13, dt)
      const sq = state.pop.x * 0.07
      if (r.stage) r.stage.style.transform = `translate(${x}%, ${y}%) rotate(${rot}deg) scale(${1 - sq * 0.6}, ${1 + sq})`
      if (r.shadow) {
        r.shadow.style.transform = `translateX(-50%) scale(${1 - y * 0.06})`
        r.shadow.style.opacity = 0.75 - y * 0.08
      }

      // follow-through: head lags the body's tilt, pigtails swing behind both
      spring(head, -rot * 0.45 + Math.sin(t * 0.83) * 1.6 - vx * 0.35, 45, 7, dt)
      const hang = -(rot + head.x) // gravity keeps the tails pointing down
      spring(tailL, hang * 0.9 - vx * 1.1 + Math.sin(t * 1.7) * 0.6, 22, 3.2, dt)
      spring(tailR, hang * 0.9 - vx * 1.3 + Math.sin(t * 1.5 + 1) * 0.6, 19, 2.8, dt)
      if (r.headBack) {
        r.headBack.style.transform = r.headFront.style.transform = `rotate(${head.x}deg)`
        r.tailL.style.transform = `rotate(${tailL.x}deg)`
        r.tailR.style.transform = `rotate(${tailR.x}deg)`
      }

      // natural blinking: random gaps, sometimes a double blink
      if (t > nextBlink) {
        blinkEnd = t + 0.13
        nextBlink = doubleBlink ? t + 0.25 : t + 2 + Math.random() * 4
        doubleBlink = !doubleBlink && Math.random() < 0.2
      }
      if (r.blink) r.blink.style.opacity = t < blinkEnd ? 1 : 0

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [r, state])

  const fade = (on) => `transition-opacity duration-300 ease-out ${on ? 'opacity-100' : 'opacity-0'}`
  return (
    <div className={`relative aspect-[455/640] ${className}`}>
      <span ref={set('shadow')} aria-hidden className="absolute -bottom-1 left-1/2 h-[3%] w-3/5 -translate-x-1/2 rounded-[50%] bg-ink/25 blur-[2px]" />
      <div ref={set('stage')} className="absolute inset-0 origin-bottom drop-shadow-[3px_6px_6px_#5a3d7a55]">
        <div className={`absolute inset-0 ${fade(!pose)}`}>
          <Img name="wing-left" imgRef={set('ghostL')} className="opacity-0 blur-[2px]" style={{ transformOrigin: ORIGIN.wingL }} />
          <Img name="wing-right" imgRef={set('ghostR')} className="opacity-0 blur-[2px]" style={{ transformOrigin: ORIGIN.wingR }} />
          <Img name="wing-left" imgRef={set('wingL')} style={{ transformOrigin: ORIGIN.wingL }} />
          <Img name="wing-right" imgRef={set('wingR')} style={{ transformOrigin: ORIGIN.wingR }} />
          <div ref={set('headBack')} className="absolute inset-0" style={{ transformOrigin: ORIGIN.head }}>
            <Img name="pigtail-left" imgRef={set('tailL')} style={{ transformOrigin: ORIGIN.tailL }} />
            <Img name="pigtail-right" imgRef={set('tailR')} style={{ transformOrigin: ORIGIN.tailR }} />
            <Img name="hair-top" />
          </div>
          <Img name="body" />
          <div ref={set('headFront')} className="absolute inset-0" style={{ transformOrigin: ORIGIN.head }}>
            <Img name="face" />
            {talking && <Img name="face-talk" className="animate-lip-sync" />}
            <Img name="face-blink" imgRef={set('blink')} className="opacity-0" />
          </div>
        </div>

        {POSES.map((p) => (
          <Img key={p} name={`pose-${p}`} className={`${fade(pose === p)} ${p === 'leap' && pose === p ? 'animate-leap' : ''} ${p === 'point' ? '-scale-x-100' : ''}`} />
        ))}

        {(pose === 'magic' || pose === 'excited') &&
          sparkles.map(([x, y, d], i) => (
            <span
              key={i}
              aria-hidden
              className="absolute animate-sparkle text-[#ffd166] [text-shadow:0_0_4px_#ff8fc1]"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s`, fontSize: 'max(10px, 0.9em)' }}
            >
              ✦
            </span>
          ))}
      </div>
    </div>
  )
}

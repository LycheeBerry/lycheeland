import { useEffect, useRef, useState } from 'react'
import AppCarousel from './AppCarousel'
import LychetteSprite from './LychetteSprite'
import { apps } from '../data/home'
import { slides } from '../data/about'
import { useMember, logOut } from '../data/member'

const TYPE_MS = 28
const whimsy = "font-['Fraunces'] [font-variation-settings:'SOFT'_100,'WONK'_1]"
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Plain text of a line, so the typewriter can count letters across bold/placeholder pieces.
const pieceText = (p) => (typeof p === 'string' ? p : p.b ?? p.ph)
const slideLines = (s) => [...(s.lines || []), ...(s.lines2 || [])]
const slideLength = (s) => slideLines(s).flat().reduce((n, p) => n + pieceText(p).length, 0)

// Draws lines but only the first `left` letters of them (the rest isn't rendered yet).
function Typed({ lines, budget }) {
  let left = budget
  return lines.map((line, i) => {
    if (left <= 0) return null
    const parts = line.map((p, j) => {
      if (left <= 0) return null
      const text = pieceText(p).slice(0, left)
      left -= pieceText(p).length
      if (typeof p === 'string') return <span key={j}>{text}</span>
      if (p.b) return <b key={j} className="font-['Lilita_One'] text-[1.15em] font-normal">{text}</b>
      return <span key={j} className="rounded-md bg-white/20 px-1.5 italic">{text}</span>
    })
    return <p key={i} className="mb-1.5 text-[17px] leading-relaxed sm:text-lg">{parts}</p>
  })
}

// A sticker cut-out (white outline, pops in, wiggles), like the little PNGs in edited videos.
function Cut({ cut, delay }) {
  const [c, x, y, r, size, label] = cut
  const style = { left: `${x}%`, top: `${y}%`, '--r': `${r}deg`, animationDelay: `${delay}ms, ${delay + 450}ms` }
  if (label)
    return <span aria-hidden className="cut-in absolute z-10 whitespace-nowrap rounded-lg bg-[#e0306a] px-3 py-0.5 font-['Lilita_One'] text-lg text-white shadow-[0_3px_0_#a3164a] sm:text-xl" style={style}>{c}</span>
  return (
    <span aria-hidden className="cut-in sticker-outline absolute z-10 leading-none" style={{ ...style, fontSize: size || 58 }}>
      {c.img ? <img src={c.img} alt="" className="h-[1em] w-auto" /> : c}
    </span>
  )
}

// Glossy candy pill used for next/back/enter.
const pill = `cursor-pointer overflow-hidden rounded-full border-[3px] border-white px-5 pb-1.5 pt-1 ${whimsy} font-extrabold transition-transform hover:-translate-y-0.5 hover:scale-105 active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd166]`

// "About Leeann": the slideshow that greets guests and brand-new members before anything else.
export default function AboutIntro({ onClose }) {
  const member = useMember()
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState(0)
  const [gesture, setGesture] = useState(slides[0].pose)
  const next = useRef(null)
  const s = slides[i]
  const total = slideLength(s)
  const typing = typed < total

  // New slide: quick gesture, then type the words out letter by letter.
  useEffect(() => {
    setGesture(s.pose)
    const g = setTimeout(() => setGesture(null), 1300)
    if (reduced()) { setTyped(total); return () => clearTimeout(g) }
    setTyped(0)
    const t = setInterval(() => setTyped((n) => (n >= total ? (clearInterval(t), n) : n + 1)), TYPE_MS)
    return () => { clearInterval(t); clearTimeout(g) }
  }, [i, s.pose, total])

  // Lock the page behind, focus "next", Esc closes.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    next.current?.focus({ preventScroll: true })
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; removeEventListener('keydown', onKey) }
  }, [onClose])

  const goNext = () => {
    if (typing) return setTyped(total) // first click finishes the line
    if (s.end) return onClose()
    setI((n) => n + 1)
  }
  const pct = (i / (slides.length - 1)) * 100
  const charms = member.charms ?? 0

  return (
    <div role="dialog" aria-modal="true" aria-label="About Leeann" className="fixed inset-0 z-50 overflow-y-auto bg-[repeating-linear-gradient(135deg,#ffc4da_0_22px,#ffd3e4_22px_44px)] px-3 py-4 sm:px-5">
      {/* the game bar stays on top, like every page */}
      <div className="mx-auto mt-6 mb-3 flex max-w-[1100px] items-center gap-3 rounded-2xl border-4 border-white bg-white px-2.5 py-1 shadow-[0_4px_0_#e7799d]">
        <span className="shrink-0 font-pixel text-[11px] leading-none text-berry max-sm:hidden">
          play my games at<b className="block font-['Leckerli_One'] text-lg font-normal leading-tight text-[#ff4f86]">Pixie Pop</b>
        </span>
        <AppCarousel apps={apps} label="Leeann's games and apps" />
      </div>

      <section className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[22px] border-4 border-white bg-[radial-gradient(ellipse_at_60%_45%,#fff_0,#ffe6ef_35%,#ffbfd3_100%)] px-4 pb-10 pt-3 shadow-[0_0_0_4px_#e0306a,0_10px_0_4px_#a3164a] sm:px-8">
        <div aria-hidden className="pointer-events-none absolute -right-16 top-10 h-[520px] w-[640px] bg-[conic-gradient(from_245deg_at_100%_50%,transparent_0_6deg,#ffe9c780_6deg_20deg,transparent_20deg_28deg,#fff3_28deg_40deg,transparent_40deg)]" />

        {/* member bar */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 rounded-[28px] bg-white/95 px-3 py-1.5 shadow-[0_3px_0_#f3a6c0,inset_0_-3px_0_#ffe3ef]">
          <span className="rounded-full bg-[linear-gradient(#ff9cc0,#e0306a)] px-3.5 py-1 font-['Lilita_One'] text-[15px] text-white shadow-[0_2px_0_#a3164a,inset_0_2px_0_#fff6]">💗 About Leeann</span>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2 text-sm">
            {member.nick ? (
              <>
                <span className="font-['Lilita_One'] text-base text-[#c2245a]">Hi {member.nick}!</span>
                <span className="rounded-full border-2 border-[#ffc4da] bg-[#fff4f8] px-2.5 font-['Lilita_One'] text-[#c2245a]">✦ {member.points} points</span>
                <span className="rounded-full border-2 border-[#d9ccff] bg-[#f6f2ff] px-2.5 font-['Lilita_One'] text-[#8466d6]">♡ {charms} charms</span>
                <button type="button" onClick={logOut} className="cursor-pointer rounded-full bg-[#ffe3ef] px-2.5 py-0.5 font-['Lilita_One'] text-[13px] text-[#c2245a]">log out</button>
              </>
            ) : (
              <span className="font-['Lilita_One'] text-base text-[#c2245a]">Hi guest! ✦</span>
            )}
            <button type="button" onClick={onClose} className="cursor-pointer rounded-full bg-[#ffe3ef] px-3 py-0.5 font-['Lilita_One'] text-[13px] text-[#c2245a] hover:bg-[#ffd0e2]">skip intro ✕</button>
          </div>
        </div>

        <h1 className="relative mt-4 text-center leading-none">
          <span className={`${whimsy} text-5xl font-black text-[#e0306a] [text-shadow:0_3px_0_#fff,0_5px_0_#f7a8c3] sm:text-6xl`}>About Me</span>
          <span className="ml-2 font-['Leckerli_One'] text-lg text-[#ff6f9a] max-sm:mt-1 max-sm:block sm:text-xl">Leeann, maker of Pixie Pop ✦</span>
        </h1>

        <div className="relative mt-5 grid items-center gap-6 lg:grid-cols-[1fr_380px]">
          {/* the card */}
          <div className="max-lg:order-2">
          <div className="relative -rotate-1">
            <div aria-hidden className="lace-edge absolute -inset-3 rounded-[44px]" />
            <div className="relative min-h-[360px] rounded-[36px] bg-[linear-gradient(165deg,#ff9cc4_0%,#f4609a_55%,#d94b8f_100%)] px-7 pb-24 pt-10 text-white shadow-[inset_0_0_0_4px_#fff,inset_0_-10px_24px_#b8185a55] sm:px-12">
              <div aria-hidden className="pointer-events-none absolute inset-x-7 top-2.5 h-16 rounded-[30px_30px_60%_60%/30px_30px_40px_40px] bg-[linear-gradient(#ffffff70,#ffffff00)]" />
              <div key={i} aria-live="polite" className="relative">
                {s.big ? (
                  <p className={`animate-[pop-in_.5s_cubic-bezier(.3,1.6,.5,1)_both] py-16 text-center text-4xl font-black leading-tight [text-shadow:0_3px_0_#c2245a] sm:text-5xl ${whimsy}`}>{s.big}</p>
                ) : (
                  <>
                    <h2 className={`mb-2 text-[28px] font-extrabold [text-shadow:0_2px_0_#c2245a] ${whimsy}`}>{s.h}</h2>
                    <Typed lines={s.lines} budget={typed} />
                    {s.h2 && typed > slideLength({ lines: s.lines }) && (
                      <>
                        <h2 className={`mb-2 mt-5 text-[28px] font-extrabold [text-shadow:0_2px_0_#c2245a] ${whimsy}`}>{s.h2}</h2>
                        <Typed lines={s.lines2} budget={typed - slideLength({ lines: s.lines })} />
                      </>
                    )}
                    {typing && <span aria-hidden className="inline-block h-4 w-0.5 animate-[lip-sync_.6s_steps(1)_infinite] bg-white align-middle" />}
                    {s.fave && !typing && (
                      <a href={s.fave.url} onClick={onClose} className="mt-2 inline-flex animate-[pop-in_.3s_ease-out] items-center gap-3 rounded-2xl bg-white py-1.5 pl-1.5 pr-2 font-['Lilita_One'] text-xl text-[#e0306a] shadow-[0_3px_0_#c2245a]">
                        <span className="grid size-11 place-items-center rounded-xl bg-[#ffd6a5] text-2xl">{s.fave.icon}</span>
                        {s.fave.title}
                        <span className="rounded-full bg-[#e0306a] px-3 text-base text-white">play now!</span>
                      </a>
                    )}
                  </>
                )}
              </div>
              {i > 0 && (
                <button type="button" onClick={() => setI((n) => n - 1)} className={`${pill} absolute bottom-7 left-7 border-white/60 bg-white/20 text-base text-white`}>back</button>
              )}
              <button ref={next} type="button" onClick={goNext} className={`${pill} absolute bottom-6 right-7 bg-[linear-gradient(#fff_0_45%,#ffe3ef_55%,#ffd0e2)] text-2xl text-[#e0306a] shadow-[0_4px_0_#b8185a,0_6px_10px_#7a0f3a44]`}>
                {s.end && !typing ? 'enter Pixie Pop ✦' : 'next'}
              </button>
            </div>
          </div>
            {/* progress ribbon with a star */}
            <div className="relative mx-auto mt-8 h-2.5 w-[70%] rounded-full bg-white shadow-[inset_0_1px_2px_#0002]" role="progressbar" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={i + 1} aria-label="About slides">
              <span className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#ffb3d6,#e0306a)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
              <span aria-hidden className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl drop-shadow-[0_2px_0_#b8185a] transition-[left] duration-500" style={{ left: `${pct}%` }}>⭐</span>
              <span className="absolute -right-14 -top-1.5 font-['Lilita_One'] text-sm text-[#c2245a]">{i + 1} / {slides.length}</span>
            </div>
          </div>

          {/* the fairy + sticker cut-outs */}
          <div className="relative mx-auto h-[300px] w-full max-w-[380px] sm:h-[420px] max-lg:order-1">
            {(s.cuts || []).map((c, k) => <Cut key={`${i}-${k}`} cut={c} delay={300 + k * 650} />)}
            <div className={`absolute inset-x-[12%] bottom-6 top-0 ${typing ? 'animate-bob' : 'animate-float'}`}>
              <LychetteSprite pose={gesture} talking={typing && !gesture} className="mx-auto h-full" />
            </div>
            <span aria-hidden className="absolute bottom-1 left-1/2 h-3.5 w-28 -translate-x-1/2 animate-float-shadow rounded-[50%] bg-[#c2245a30] blur-[3px]" />
          </div>
        </div>
      </section>
    </div>
  )
}

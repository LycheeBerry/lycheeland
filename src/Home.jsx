import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import AboutIntro from './components/AboutIntro'
import LychetteSprite from './components/LychetteSprite'
import FlipPhone from './components/FlipPhone'
import AppCarousel from './components/AppCarousel'
import SpeechBubble from './components/SpeechBubble'
import { apps, hotPicks, faves, freebies } from './data/home'
import { useMember, logIn, logOut } from './data/member'

// EverythingGirl-style front page, rebuilt so each block has one portfolio job:
// app bar = launch finished apps, Hot Picks = work in progress, Faves = other artists,
// Freebies = goodies from Leeann's art, heart = points. Lychette perches by the logo
// and flies down onto the heart when you log in.

const script = "font-['Leckerli_One']"
const chunky = "font-['Lilita_One']"

function Ribbon({ children }) {
  return (
    <span className={`absolute -top-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-gradient-to-b from-[#ff7aa0] to-[#e8457a] px-6 py-1 text-xl text-white shadow-[0_3px_0_#b01f55] [text-shadow:0_2px_0_#b01f55] sm:text-2xl ${chunky}`}>
      {children}
    </span>
  )
}

// Intro: on the first home visit of a page load, every block marked with {...pop(i)} slaps on
// like a sticker, in order of i (~1s total), and the logo goes "pop!". CSS: .home-intro [data-pop].
// To add/reorder blocks, just spread pop(n) on the element (it must accept style + data-*).
// While `wait` is true (the About intro is covering the page) the blocks stay hidden and the
// intro starts the moment it turns false. `started` latches so reopening About never replays it.
let introPlayed = false
function usePop(wait) {
  const [on] = useState(() => !introPlayed)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (on && !wait && !started) { introPlayed = true; setStarted(true) }
  }, [on, wait, started])
  return { on, started, pop: (i) => (on ? { 'data-pop': '', style: { '--i': i } } : {}) }
}

const Panel = ({ title, className = '', children, ...rest }) => (
  <section {...rest} className={`relative rounded-[22px] border-4 border-white bg-[#fff4f8] px-3.5 pb-4 pt-8 shadow-[0_6px_0_#e7799d,0_10px_20px_#c2245a33] ${className}`}>
    <Ribbon>{title}</Ribbon>
    {children}
  </section>
)

function AppBar(props) {
  return (
    <div {...props} className="mx-auto mt-6 mb-3 flex max-w-[1100px] items-center gap-3 rounded-2xl border-4 border-white bg-white px-2.5 py-1 shadow-[0_4px_0_#e7799d]">
      <span className="shrink-0 font-pixel text-[11px] leading-none text-berry max-sm:hidden">
        play my games at<b className={`block text-lg leading-tight font-normal text-[#ff4f86] ${script}`}>Pixie Pop</b>
      </span>
      <AppCarousel apps={apps} label="Leeann's games and apps" />
    </div>
  )
}

// Glossy 3D candy button: a rim, a shaded body, a soft top shine and a bounce of light at the bottom.
function GoButton({ label }) {
  return (
    <button
      type="submit"
      aria-label={label}
      className="group relative inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[linear-gradient(#fff,#ffc2d6_55%,#d9487a)] p-[3px] shadow-[0_3px_0_#a3164a,0_5px_8px_#7a0f3a55] transition-transform hover:scale-110 active:translate-y-0.5 active:shadow-[0_1px_0_#a3164a] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd166]"
    >
      <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,#ff9cc0,#f2457f_55%,#b8185a)] shadow-[inset_0_-4px_6px_#8a0f4277,inset_0_2px_3px_#fff8]">
        <span aria-hidden className="absolute inset-x-[16%] top-[6%] h-[42%] rounded-[50%] bg-[linear-gradient(#fffffff2,#ffffff1a)]" />
        <span aria-hidden className="absolute bottom-[8%] left-1/2 h-[14%] w-[44%] -translate-x-1/2 rounded-[50%] bg-[#ffd0e2] opacity-60 blur-[1px]" />
        <span className="relative mt-0.5 font-['Lilita_One'] text-[15px] leading-none tracking-wide text-white [text-shadow:0_1.5px_0_#9e1350]">GO</span>
      </span>
    </button>
  )
}

function Login({ onLogin, onAbout }) {
  const member = useMember()
  const [nick, setNick] = useState('')
  const field = 'w-full min-w-0 rounded-lg border-2 border-[#c2245a] bg-white px-2 py-0.5 text-base text-ink'

  if (member.nick)
    return (
      <div className="relative text-white">
        <h2 className={`text-3xl leading-tight [text-shadow:2px_2px_0_#c2245a] ${chunky}`}>Welcome back, {member.nick}!</h2>
        <p className="mt-1">Lychette saved your spot ✦<br />Your pocket pixie texted you ✉</p>
        <p className="mt-3 inline-block rounded-xl bg-white px-3 py-1 font-pixel text-lg text-ink shadow-[0_3px_0_#c2245a]">✦ {member.points} points</p>
        <button type="button" onClick={logOut} className="ml-3 cursor-pointer text-sm underline">log out</button>
        {onAbout && <button type="button" onClick={onAbout} className="ml-3 cursor-pointer text-sm underline">about Leeann ♡</button>}
      </div>
    )

  return (
    <form
      className="relative text-white"
      onSubmit={(e) => { e.preventDefault(); onLogin(logIn(nick)) }}
    >
      <h2 className={`flex items-center gap-2 text-3xl [text-shadow:2px_2px_0_#c2245a] ${chunky}`}>
        NEW? Join now! <GoButton label="Join" />
      </h2>
      <h3 className={`mt-1 text-xl ${chunky}`}>Already a member? Log in!</h3>
      <label className="mt-1.5 flex items-center gap-2 font-['Caveat'] text-[22px]">
        Nickname: <input className={field} value={nick} onChange={(e) => setNick(e.target.value)} placeholder="nickname" autoComplete="nickname" />
      </label>
      <label className="mt-1.5 flex items-center gap-2 font-['Caveat'] text-[22px]">
        Password: <input className={field} type="password" placeholder="••••••••" autoComplete="current-password" />
        <GoButton label="Log in" />
      </label>
      <p className="mt-2 text-[11px] opacity-90">preview: any nickname works, nothing leaves your browser</p>
      <a href="#/town" className="mt-2 inline-block rounded-full bg-white px-3 py-0.5 font-round text-sm text-[#e0306a] shadow-[0_2px_0_#c2245a]">✦ just peeking? play as a guest ✦</a>
    </form>
  )
}

// The points badge: a gold heart locket with its hoop fixed on top. Lychette perches on top after you log in.
const HEART = 'M125 222C40 160 6 120 8 70 10 30 40 8 72 8c26 0 42 14 53 34C136 22 152 8 178 8c32 0 62 22 64 62 2 50-32 90-117 152Z'
function Heart({ member, anchor, ...rest }) {
  return (
    <a {...rest} href={member.nick ? '#/play/likimi' : '#/town'} className="relative mx-auto block aspect-[250/290] w-[230px] drop-shadow-[0_6px_0_#e7799d] transition-transform hover:rotate-2 hover:scale-105">
      <span ref={anchor} className="absolute left-[30%] top-[25%] size-0" aria-hidden />
      <svg viewBox="0 0 250 290" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset=".35" stopColor="#ffd166" /><stop offset=".7" stopColor="#e9a83a" /><stop offset="1" stopColor="#ffe08a" /></linearGradient>
          <radialGradient id="enamel" cx=".4" cy=".3"><stop offset="0" stopColor="#ffe3ef" /><stop offset=".6" stopColor="#ff9ab8" /><stop offset="1" stopColor="#f06a96" /></radialGradient>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.6" fill="#fff6" /></pattern>
        </defs>
        {/* hoop + cap, fixed right onto the heart's top dip (no chain) */}
        <circle cx="125" cy="66" r="15" fill="none" stroke="#a8711f" strokeWidth="9" />
        <circle cx="125" cy="66" r="15" fill="none" stroke="url(#gold)" strokeWidth="6" />
        <path d="M120 54a6 6 0 0 1 10 0" fill="none" stroke="#fffbe8" strokeWidth="2" strokeLinecap="round" />
        <path d="M113 84h24l-4 18h-16Z" fill="url(#gold)" stroke="#a8711f" strokeWidth="2" strokeLinejoin="round" />
        <rect x="111" y="80" width="28" height="8" rx="4" fill="url(#gold)" stroke="#a8711f" strokeWidth="2" />
        <path d="M116 83h12" stroke="#fffbe8" strokeWidth="2" strokeLinecap="round" />
        <g transform="translate(0 56)">
          <path d={HEART} fill="url(#gold)" stroke="#fff" strokeWidth="5" />
          <path d={HEART} fill="none" stroke="#c98a2a" strokeWidth="1.5" transform="translate(125 115) scale(.93) translate(-125 -115)" />
          <path d={HEART} fill="url(#enamel)" transform="translate(125 118) scale(.8) translate(-125 -118)" />
          <path d={HEART} fill="url(#dots)" transform="translate(125 118) scale(.8) translate(-125 -118)" />
          <path d={HEART} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 5" transform="translate(125 120) scale(.72) translate(-125 -120)" />
          {/* filigree swirls + gem */}
          <path d="M40 60q-10 18 6 28q10 6 14-4 M210 60q10 18-6 28q-10 6-14-4" fill="none" stroke="#fff8d6" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M125 30l7 8-7 9-7-9Z" fill="#c9b6ff" stroke="#fff" strokeWidth="2" />
          <ellipse cx="70" cy="40" rx="18" ry="7" fill="#fff" opacity=".55" transform="rotate(-30 70 40)" />
          {/* side hinge */}
          <g transform="rotate(-20 14 112)">
            <rect x="6" y="96" width="16" height="32" rx="6" fill="url(#gold)" stroke="#a8711f" strokeWidth="2" />
            <path d="M7 107h14M7 117h14" stroke="#a8711f" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
      <span className="absolute inset-x-8 bottom-[22%] top-[36%] flex flex-col items-center justify-center text-center">
        {member.nick ? (
          <>
            <b className={`text-lg font-normal text-white [-webkit-text-stroke:4px_#c2245a] [paint-order:stroke] ${chunky}`}>My Points</b>
            <b className={`text-4xl font-normal text-white [-webkit-text-stroke:5px_#c2245a] [paint-order:stroke] [text-shadow:0_3px_0_#c2245a] ${chunky}`}>✦ {member.points}</b>
            <i className={`not-italic text-sm text-white underline [-webkit-text-stroke:3px_#c2245a] [paint-order:stroke] ${script}`}>spend in Dolltopia ▶</i>
          </>
        ) : (
          <>
            <b className={`text-lg font-normal leading-none text-white [-webkit-text-stroke:4px_#c2245a] [paint-order:stroke] ${chunky}`}>Join the</b>
            <b className={`text-[30px] font-normal leading-none text-white [-webkit-text-stroke:5px_#c2245a] [paint-order:stroke] [text-shadow:0_3px_0_#c2245a] ${chunky}`}>Sparkle<br />Club!</b>
            <i className={`not-italic text-sm text-white underline [-webkit-text-stroke:3px_#c2245a] [paint-order:stroke] ${script}`}>earn points ✦</i>
          </>
        )}
      </span>
    </a>
  )
}

const ABOUT_SEEN = 'pixiepop:about-seen' // per visit (session), so guests see it each time they come back

export default function Home() {
  const member = useMember()
  // About Leeann greets guests (every visit) and brand-new members first; returning members open it from the link.
  const [about, setAbout] = useState(() => {
    try { return !member.nick && !sessionStorage.getItem(ABOUT_SEEN) } catch { return !member.nick }
  })
  const closeAbout = useCallback(() => {
    try { sessionStorage.setItem(ABOUT_SEEN, '1') } catch { /* private mode */ }
    setAbout(false)
  }, [])
  const page = useRef(null)
  const perch = useRef(null)
  const heart = useRef(null)
  const [spot, setSpot] = useState(null)
  const { on: intro, started, pop } = usePop(about)
  const [pose, setPose] = useState(intro ? 'wave' : null) // waves hello as she pops in
  const [bubble, setBubble] = useState(!intro)
  useEffect(() => {
    if (!intro || !started) return
    const t = setTimeout(() => setPose((p) => (p === 'wave' ? null : p)), 2600)
    const b = setTimeout(() => setBubble(true), 1050) // she says hi once she's popped in
    return () => { clearTimeout(t); clearTimeout(b) }
  }, [intro, started])
  const [line, setLine] = useState('Hiii! I’m Lychette. Log in and watch me fly ✦')
  const [burst, setBurst] = useState(0)
  const [said, setSaid] = useState(0) // bumps so the same line can be said again
  const [talking, setTalking] = useState(false)

  // Lychette's position = the perch by the logo, or the top of the heart once you're logged in.
  useLayoutEffect(() => {
    const place = () => {
      const a = (member.nick ? heart : perch).current, p = page.current
      if (!a || !p) return
      const r = a.getBoundingClientRect(), o = p.getBoundingClientRect()
      const w = member.nick ? 110 : Math.min(160, Math.max(90, o.width * 0.14))
      setSpot({ left: r.left - o.left - w / 2, top: r.top - o.top - w * 1.36, width: w })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(page.current)
    return () => ro.disconnect()
  }, [member.nick])

  const onLogin = (earned) => {
    if (earned >= 10) setAbout(true) // just joined: show the About intro first
    setPose('leap')
    setBurst((b) => b + 1)
    setSaid((n) => n + 1)
    setLine(earned ? `Yay, you’re here! +${earned} points ✦` : 'Welcome back! See you tomorrow for another point ✦')
    setTimeout(() => setPose('excited'), 700)
    setTimeout(() => setPose(null), 3200)
  }
  const tips = ['Psst! Hidden sparkles are tucked in every shop ✦', 'Check your flip phone, your pixie texts you when something new drops!', 'My Faves are sites Leeann thinks are super cool ♡', 'Hot Picks = what Leeann is making right now!']
  const [tip, setTip] = useState(0)
  const tap = () => {
    setLine(tips[tip % tips.length]); setTip((t) => t + 1); setSaid((n) => n + 1)
    setPose('magic'); setTimeout(() => setPose(null), 2200)
  }

  return (
    <div className={`${intro ? (started ? 'home-intro' : 'home-intro-wait') : ''} min-h-screen bg-[repeating-linear-gradient(135deg,#ffc4da_0_22px,#ffd3e4_22px_44px)] px-3 py-4 sm:px-5`}>
      {about && <AboutIntro onClose={closeAbout} />}
      <AppBar {...pop(0)} />
      <main ref={page} className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[22px] border-4 border-ink bg-gradient-to-br from-[#ff8fae] via-[#ffb3c8] to-[#ffe2ec] pb-6">
        <div aria-hidden className="pointer-events-none absolute left-[40%] top-[-120px] h-[420px] w-[520px] bg-[radial-gradient(#fff9,#fff0_65%)]" />

        {/* top: login corner, logo, phone */}
        <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr_150px]">
          <div {...pop(1)} className="relative bg-[radial-gradient(circle_at_0_0,#ff6f97_0_70%,transparent_71%)] px-5 pb-6 pt-4 max-lg:bg-[#ff6f97] max-lg:rounded-b-[30px] lg:min-h-[260px]">
            <Login onLogin={onLogin} onAbout={() => setAbout(true)} />
          </div>
          <div className="relative flex items-center justify-center pt-2 lg:justify-start">
            <h1 {...pop(2)} className={`-rotate-6 text-[#ff4f86] [-webkit-text-stroke:4px_#fff] [paint-order:stroke] [text-shadow:0_5px_0_#c2245a,0_8px_10px_#c2245a55] leading-[.85] ${script}`}>
              <span className="block text-7xl sm:text-[96px]">Pixie</span>
              <span className="ml-[120px] block text-7xl sm:text-[92px]">Pop<small className="text-3xl"> ✦</small></span>
            </h1>
            {intro && started && (
              <span aria-hidden className="pointer-events-none absolute left-[2%] top-[4%] z-10 -rotate-12 motion-reduce:hidden">
                <span className={`animate-pop-word block rounded-2xl border-[3px] border-ink bg-white px-3 text-3xl text-[#e0306a] shadow-[3px_3px_0_#5a3d7a33] [animation-delay:250ms] ${chunky}`}>pop!</span>
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="animate-burst absolute left-1/2 top-1/2 text-xl text-white [animation-delay:250ms] [animation-fill-mode:both] [text-shadow:0_0_8px_#ffd166]" style={{ '--deg': `${i * 45}deg` }}>✦</span>
                ))}
              </span>
            )}
            <span ref={perch} aria-hidden className="absolute bottom-[-6px] right-[6%] size-0 lg:right-[2%]" />
          </div>
          <div {...pop(8)} className="relative flex justify-end px-4 pt-3 max-lg:absolute max-lg:right-0 max-lg:top-0 max-lg:hidden">
            <FlipPhone />
          </div>
        </div>

        {/* Lychette: perched by the logo, flies to the heart on login */}
        {spot && (
          <div
            className="pointer-events-none absolute z-20 transition-[left,top,width] duration-[1400ms] ease-[cubic-bezier(.4,-0.3,.3,1.2)]"
            style={spot}
          >
            <button type="button" onClick={tap} aria-label="Lychette, tap for a tip" className="pointer-events-auto block w-full cursor-pointer">
              <div {...pop(9)}><div className="animate-float"><LychetteSprite pose={pose} talking={talking && !pose} /></div></div>
            </button>
            {bubble && <SpeechBubble text={line} id={said} onTalking={setTalking} className="right-[78%] top-[3%] max-sm:hidden" />}
          </div>
        )}
        {burst > 0 && (
          <div key={burst} aria-hidden className="pointer-events-none absolute z-30" style={{ left: spot?.left + spot?.width / 2, top: (spot?.top || 0) + (spot?.width || 0) * 1.2 }}>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="animate-burst absolute text-2xl text-white [text-shadow:0_0_10px_#ffd166]" style={{ '--deg': `${i * 30}deg` }}>{i % 2 ? '✦' : '♥'}</span>
            ))}
          </div>
        )}

        {/* body */}
        <div className="relative mt-8 grid grid-cols-1 gap-10 px-4 sm:px-6 lg:mt-2 lg:grid-cols-[320px_250px_1fr] lg:items-start lg:gap-6">
          <Panel {...pop(3)} title="Lychette's Hot Picks!" className="lg:-rotate-1">
            <p className="-mt-1 text-center font-['Caveat'] text-xl text-[#8466d6]">what Leeann's making right now</p>
            {hotPicks.map((h) => (
              <a key={h.label} href={h.url} className="mt-2.5 flex items-center gap-3 rounded-2xl bg-white p-2 shadow-[0_3px_0_#f3b6ca] transition-transform hover:-translate-y-0.5">
                <span className="grid h-[60px] w-[68px] shrink-0 place-items-center rounded-xl border-[3px] border-[#ffb3c8] text-3xl" style={{ background: h.bg }}>{h.icon}</span>
                <span><b className={`block text-[23px] font-normal leading-none ${chunky}`} style={{ color: h.color }}>{h.label}</b><span className="text-sm">{h.text}</span></span>
              </a>
            ))}
          </Panel>

          <div className="flex flex-col items-center gap-4 lg:pt-16">
            <Heart {...pop(4)} member={member} anchor={heart} />
            <a {...pop(5)} href="#/town" className="group flex max-w-[280px] items-center gap-3 rounded-2xl border-[3px] border-white bg-gradient-to-b from-[#d9f0ff] to-[#a9dcff] px-3 py-2 shadow-[0_4px_0_#6aa8d8] transition-transform hover:-translate-y-0.5">
              <span className="text-4xl transition-transform group-hover:-rotate-6" aria-hidden>🏡</span>
              <span className="leading-tight">
                <b className={`block text-xl font-normal text-[#2f6fa8] ${chunky}`}>Enter the Town ▶</b>
                <span className="text-[13px] text-[#2f6fa8]">go <b>behind the scenes</b>: sketches, code &amp; how I built each project 🔧</span>
              </span>
            </a>
          </div>

          <div className="flex flex-col gap-10 lg:gap-6 lg:pt-6">
            <Panel {...pop(6)} title="Lychette's Faves" className="lg:rotate-[.8deg]">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {faves.map((f) => (
                  <a key={f.title} href={f.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl bg-white p-1.5 text-xs leading-tight shadow-[0_3px_0_#f3b6ca] hover:-translate-y-0.5 transition-transform">
                    <span className="relative h-14 w-[68px] shrink-0 overflow-hidden rounded-lg before:absolute before:inset-x-0 before:top-0 before:h-2 before:bg-black/10" style={{ background: f.shot }} />
                    <span><b className="block font-round text-[15px] leading-none text-berry">{f.title}</b><span className="text-[#8466d6]">{f.note}</span></span>
                  </a>
                ))}
              </div>
              <a href="#" className="absolute -bottom-3.5 right-4 rounded-full bg-[#8466d6] px-3 py-0.5 font-round text-sm text-white shadow-[0_3px_0_var(--color-ink)]">see all faves ▶</a>
            </Panel>
            <section {...pop(7)} className="flex flex-wrap items-center gap-2 rounded-[22px] border-4 border-white bg-[#fff4f8] px-3 py-2 shadow-[0_6px_0_#e7799d]">
              <h2 className={`whitespace-nowrap text-[22px] text-[#ff4f86] ${chunky}`}>Freebies!</h2>
              {freebies.map((f) => (
                <a key={f.label} href={f.url} className="min-w-16 flex-1 rounded-xl border-2 border-[#ffc2d6] bg-white px-1 py-1 text-center font-round text-xs leading-tight">
                  <span className="block text-lg">{f.icon}</span>{f.label}
                </a>
              ))}
            </section>
          </div>
        </div>
      </main>
      <p className="mt-3 text-center font-round text-sm text-[#c2245a]">
        💌 <a href="mailto:hello@example.com" className="underline">Mail Lychette</a> (contact &amp; commissions) · 💗 <button type="button" onClick={() => setAbout(true)} className="cursor-pointer underline">About Leeann</button> · 📄 <a href="#" className="underline">Plain résumé view</a> · 📖 <a href="#" className="underline">Sign the guestbook</a> · © 2026 Leeann
      </p>
      <FlipPhone className="fixed bottom-3 left-3 z-30 origin-bottom-left max-sm:scale-75 lg:hidden" />
    </div>
  )
}

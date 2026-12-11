// Lychette as an old-school Flash-style puppet, built from Leeann's fairy_animation_kit.
// Every file in public/lychette/ shares the same 459x640 stage, so layers just stack.
// Idle = layered puppet (wings flutter, head sways, eyes blink).
// `pose` crossfades to a full-body pose drawing: 'wave', 'magic' (wand) or 'leap'.
const src = (name) => `/lychette/${name}.webp`
const Img = ({ name, className = '', style }) => (
  <img src={src(name)} alt="" draggable="false" className={`absolute inset-0 size-full max-w-none select-none ${className}`} style={style} />
)

// Pivots in % of the stage, from the kit's rig.json.
const head = 'absolute inset-0 origin-[51.2%_25.6%] animate-head-sway'
const sparkles = [
  [6, 4, 0], [20, 2, 0.35], [2, 16, 0.7], [16, 18, 1.05], [10, 28, 0.5], [24, 10, 0.85],
]

export const POSES = ['wave', 'magic', 'leap']

export default function LychetteSprite({ pose, className = '' }) {
  const fade = (on) => `transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`
  return (
    <div className={`relative aspect-[459/640] ${className}`}>
      <div className={`absolute inset-0 ${fade(!pose)}`}>
        <Img name="wing-left" className="origin-[53.3%_33.5%] animate-flutter-left" />
        <Img name="wing-right" className="origin-[54.7%_33.5%] animate-flutter-right" />
        <div className={head}><Img name="hair" /></div>
        <Img name="body" />
        <div className={head}>
          <Img name="face" />
          <Img name="face-blink" className="animate-blink" />
        </div>
      </div>

      {POSES.map((p) => (
        <Img key={p} name={`pose-${p}`} className={`${fade(pose === p)} ${p === 'leap' && pose === p ? 'animate-leap' : ''}`} />
      ))}

      {pose === 'magic' &&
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
  )
}

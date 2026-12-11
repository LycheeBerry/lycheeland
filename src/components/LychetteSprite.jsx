// Lychette as an old-school Flash-style puppet, built from Leeann's fairy_animation_kit.
// Every file in public/lychette/ shares the same 455x640 stage, so layers just stack.
// Idle = layered puppet (wings flutter, head sways, eyes blink).
// `pose` crossfades to a full-body pose drawing (see POSES). `talking` lip-syncs the idle face.
// 'point' is mirrored so she points left, into the page, from her corner.
const src = (name) => `/lychette/${name}.webp`
const Img = ({ name, className = '', style }) => (
  <img src={src(name)} alt="" draggable="false" className={`absolute inset-0 size-full max-w-none select-none ${className}`} style={style} />
)

// Pivots in % of the stage, from the kit's rig.json.
const head = 'absolute inset-0 origin-[51.2%_25.4%] animate-head-sway'
const sparkles = [
  [6, 4, 0], [20, 2, 0.35], [2, 16, 0.7], [16, 18, 1.05], [10, 28, 0.5], [24, 10, 0.85],
]

export const POSES = ['wave', 'magic', 'leap', 'excited', 'point', 'think']

// Every image Lychette uses, so the loading screen can preload her.
export const LYCHETTE_ASSETS = [
  'wing-left', 'wing-right', 'hair', 'body', 'face', 'face-talk', 'face-blink', ...POSES.map((p) => `pose-${p}`),
].map(src)

export default function LychetteSprite({ pose, talking, className = '' }) {
  const fade = (on) => `transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`
  return (
    <div className={`relative aspect-[455/640] ${className}`}>
      <div className={`absolute inset-0 ${fade(!pose)}`}>
        <Img name="wing-left" className="origin-[53.3%_33.3%] animate-flutter-left" />
        <Img name="wing-right" className="origin-[54.7%_33.3%] animate-flutter-right" />
        <div className={head}><Img name="hair" /></div>
        <Img name="body" />
        <div className={head}>
          <Img name="face" />
          {talking && <Img name="face-talk" className="animate-lip-sync" />}
          <Img name="face-blink" className="animate-blink" />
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
  )
}

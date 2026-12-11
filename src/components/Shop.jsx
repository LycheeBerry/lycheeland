// Storefronts for the town street. Pick one per project with `shop.building` in projects.js.
const ink = { stroke: '#5a3d7a', strokeWidth: 4 }
const thin = { stroke: '#5a3d7a', strokeWidth: 3 }
const scallops = 'q-10 12 -20 0 '.repeat(10)

const buildings = {
  gallery: (
    <svg viewBox="0 0 230 250" width="230" height="250">
      <rect x="15" y="60" width="200" height="190" fill="#ffd6e8" {...ink} />
      <path d="M5 70 L115 10 L225 70 Z" fill="#ff8fc1" {...ink} />
      <rect x="35" y="95" width="70" height="60" fill="#fff" {...thin} />
      <rect x="125" y="95" width="70" height="60" fill="#fff" {...thin} />
      <rect x="42" y="102" width="56" height="46" fill="#c9b6ff" />
      <path d="M50 140 l14-20 12 14 8-8 14 14z" fill="#7ccf8a" /><circle cx="85" cy="112" r="6" fill="#ffd166" />
      <rect x="132" y="102" width="56" height="46" fill="#ffb3d6" />
      <path d="M150 112h6v6h-6z M162 118h6v6h-6z M156 124h6v6h-6z M168 110h6v6h-6z" fill="#e04f85" />
      <rect x="90" y="180" width="50" height="70" rx="25" fill="#c9b6ff" {...ink} />
      <path d={`M15 60 h200 v18 ${scallops}z`} fill="#fff" {...thin} />
    </svg>
  ),
  greenhouse: (
    <svg viewBox="0 0 230 230" width="230" height="230">
      <path d="M20 230 V110 a95 95 0 0 1 190 0 V230 Z" fill="#d9f0ff" fillOpacity=".9" {...ink} />
      <path d="M115 15 V230 M20 140 H210 M45 55 Q115 120 185 55 M62 230 V75 M168 230 V75" stroke="#4a90c9" strokeWidth="3" fill="none" />
      <circle cx="70" cy="190" r="22" fill="#7ccf8a" {...thin} />
      <circle cx="160" cy="195" r="18" fill="#ff8fc1" {...thin} />
      <path d="M100 200 l15 -30 15 30 z" fill="#c9b6ff" {...thin} />
    </svg>
  ),
  boutique: (
    <svg viewBox="0 0 250 270" width="250" height="270">
      <defs>
        <pattern id="awning" width="40" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#ff8fc1" /><rect x="20" width="20" height="10" fill="#fff" />
        </pattern>
      </defs>
      <rect x="15" y="50" width="220" height="220" fill="#ece4ff" {...ink} />
      <rect x="5" y="30" width="240" height="30" fill="#c9b6ff" {...ink} />
      <path d="M15 60 h220 v30 h-220z" fill="url(#awning)" {...thin} />
      <rect x="30" y="110" width="110" height="110" fill="#fff" {...thin} />
      <path d="M70 130 a15 15 0 1 1 30 0 v10 l10 6 -6 40 h-38 l-6-40 10-6z" fill="#ff8fc1" stroke="#5a3d7a" strokeWidth="2.5" />
      <circle cx="85" cy="122" r="8" fill="#ffe0cc" stroke="#5a3d7a" strokeWidth="2" />
      <line x1="85" y1="186" x2="85" y2="215" {...thin} />
      <rect x="160" y="150" width="60" height="120" rx="4" fill="#ffd166" {...ink} />
      <circle cx="205" cy="210" r="4" fill="#5a3d7a" />
    </svg>
  ),
  arcade: (
    <svg viewBox="0 0 210 240" width="210" height="240">
      <rect x="15" y="40" width="180" height="200" fill="#a9dcff" {...ink} />
      <rect x="35" y="65" width="140" height="80" rx="8" fill="#5a3d7a" />
      <rect x="45" y="73" width="120" height="64" rx="4" fill="#ffd6e8" />
      <path d="M70 105h10v-10h10v10h10v10h-10v10h-10v-10h-10z" fill="#ff7aa8" />
      <circle cx="130" cy="100" r="6" fill="#c9b6ff" /><circle cx="145" cy="112" r="6" fill="#7ccf8a" />
      <rect x="70" y="170" width="70" height="70" fill="#fff" {...ink} />
      {[15, 60, 105, 150, 195].map((x) => <circle key={x} cx={x} cy="40" r="8" fill="#ffd166" stroke="#5a3d7a" strokeWidth="2" />)}
    </svg>
  ),
}

export default function Shop({ project, onOpen }) {
  const { shop } = project
  return (
    <button
      onClick={() => onOpen(project)}
      className="group relative flex-none pt-6 transition hover:-translate-y-1.5 focus-visible:outline-4 focus-visible:outline-berry"
    >
      <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-2xl border-[3px] border-ink bg-white px-3.5 font-round text-lg font-semibold shadow-[0_4px_0_#5a3d7a33] transition group-hover:bg-bubblegum group-hover:text-white">
        {shop.name}
      </span>
      <div className="w-[150px] drop-shadow-[5px_6px_0_#5a3d7a33] sm:w-[190px] [&>svg]:h-auto [&>svg]:w-full">{buildings[shop.building]}</div>
    </button>
  )
}

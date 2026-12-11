const tints = {
  pink: 'from-blush to-[#ffb3d6]',
  blue: 'from-sky to-babyblue',
  lavender: 'from-lilac to-lavender',
}

// One square on the lobby grid.
export default function GameTile({ project, onOpen }) {
  const { title, tagline, icon, color } = project
  return (
    <button
      onClick={() => onOpen(project)}
      className={`gloss group pixel-border flex aspect-square flex-col items-center justify-center gap-2 bg-gradient-to-b p-3 text-center transition hover:-translate-y-1 hover:rotate-1 focus-visible:outline-4 focus-visible:outline-berry ${tints[color]}`}
    >
      <span className="animate-bob text-5xl drop-shadow-[2px_3px_0_#0002] sm:text-6xl" aria-hidden>
        {icon}
      </span>
      <span className="font-pixel text-xl leading-tight">{title}</span>
      <span className="text-xs opacity-80">{tagline}</span>
    </button>
  )
}

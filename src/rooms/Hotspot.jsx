// The glowing object in a room that takes visitors to the real website.
export default function Hotspot({ project, className = '' }) {
  const { url, hotspot } = project
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group absolute flex flex-col items-center ${className}`}
    >
      <span className="animate-bob text-6xl drop-shadow-[0_0_12px_#fff] transition group-hover:scale-110">{hotspot.icon}</span>
      <span className="pixel-border mt-2 bg-white px-2 py-0.5 font-pixel text-sm">
        {hotspot.label} ↗
      </span>
    </a>
  )
}

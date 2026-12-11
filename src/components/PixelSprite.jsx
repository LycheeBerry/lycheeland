import { palette, sprites } from '../data/sprites'

// Renders a sprite from src/data/sprites.js as crisp SVG pixels.
export default function PixelSprite({ name, size = 48, className = '' }) {
  const grid = sprites[name] ?? sprites.lychee
  return (
    <svg viewBox={`0 0 ${grid.length} ${grid.length}`} width={size} height={size} shapeRendering="crispEdges" className={className} aria-hidden>
      {grid.flatMap((row, y) => [...row].map((c, x) => c !== '.' && <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[c]} />))}
    </svg>
  )
}

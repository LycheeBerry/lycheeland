import PixelSprite from './PixelSprite'

// Shows a project's screenshot, or a cute placeholder until one is added.
export default function Screenshot({ project }) {
  if (project.screenshot) {
    return <img src={project.screenshot} alt={`${project.title} screenshot`} className="pixel-border aspect-video w-full object-cover" />
  }
  return (
    <div className="pixel-border grid aspect-video w-full place-items-center bg-[repeating-linear-gradient(45deg,var(--color-blush)_0_12px,var(--color-lilac)_12px_24px)]">
      <PixelSprite name={project.sprite} size={96} />
    </div>
  )
}

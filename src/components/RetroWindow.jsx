// Y2K desktop window: glossy title bar, pixel outline, optional close button.
export default function RetroWindow({ title, onClose, className = '', children }) {
  return (
    <section className={`pixel-border bg-white/90 ${className}`} role="dialog" aria-label={title}>
      <header className="gloss flex items-center gap-2 bg-gradient-to-r from-bubblegum via-lavender to-babyblue px-3 py-1.5 font-pixel text-white [text-shadow:1px_1px_0_var(--color-ink)]">
        <span aria-hidden>♡</span>
        <h2 className="flex-1 truncate text-lg">{title}</h2>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close window"
            className="grid size-6 place-items-center rounded-sm bg-blush font-bold text-berry shadow-[inset_-2px_-2px_0_#0002] hover:bg-white"
          >
            ×
          </button>
        )}
      </header>
      <div className="p-4">{children}</div>
    </section>
  )
}

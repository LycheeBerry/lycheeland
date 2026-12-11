const colors = {
  pink: 'from-[#ffb3d6] to-bubblegum border-berry',
  blue: 'from-sky to-babyblue border-[#4a90c9]',
  yellow: 'from-[#fff3c4] to-[#ffd166] border-[#d9963a]',
  lavender: 'from-lilac to-lavender border-[#8466d6]',
}

// Glossy candy button. Pass `href` to render a link (external links open in a new tab).
export default function BubbleButton({ color = 'pink', href, className = '', children, ...props }) {
  const Tag = href ? 'a' : 'button'
  const external = href?.startsWith('http')
  const linkProps = href ? { href, ...(external && { target: '_blank', rel: 'noopener noreferrer' }) } : {}
  return (
    <Tag
      {...linkProps}
      {...props}
      className={`gloss inline-flex items-center justify-center gap-2 rounded-full border-2 bg-gradient-to-b px-6 py-2 font-pixel text-lg text-white [text-shadow:1px_2px_0_#5a3d7a99] shadow-[0_4px_0_#0002] transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5 ${colors[color]} ${className}`}
    >
      {children}
    </Tag>
  )
}

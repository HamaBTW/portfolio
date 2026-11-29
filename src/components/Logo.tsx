/**
 * The "MA." monogram (public/logo.svg), cropped to the letters, transparent background.
 * Letters use currentColor so it follows the surrounding text colour; the dot stays signal orange.
 */
export function Logo({ size = 24, className = '' }: { size?: number; className?: string }) {
  // viewBox hugs the artwork: x 268–757, y 380–645
  const w = (size * 489) / 265
  return (
    <svg
      className={className}
      width={w}
      height={size}
      viewBox="268 380 489 265"
      aria-hidden
      focusable="false"
    >
      <g fill="currentColor">
        <polygon points="268,380 323,380 387,518 451,380 504,380 504,484 456,612 456,482 402,584 372,584 318,482 318,644 268,644" />
        <path
          fillRule="evenodd"
          d="M556,380 L612,380 L707,644 L654,644 L634,583 L534,583 L514,644 L461,644 Z M584,436 L548,542 L620,542 Z"
        />
      </g>
      <circle cx="736" cy="624" r="21" fill="var(--signal)" />
    </svg>
  )
}

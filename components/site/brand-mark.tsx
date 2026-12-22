interface BrandMarkProps {
  size: number
  /** Corner radius on the 64-unit grid. */
  radius?: number
}

/** Three sheets of paper crossing into an S. Keep the shapes the same as in public/icon.svg. */
export function BrandMark({ size, radius = 13 }: BrandMarkProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx={radius} fill="#18222a" />
      <path fill="#f7dc62" d="M11 10H53V23H11Z" />
      <path fill="#93c5ea" d="M11 41H53V54H11Z" />
      <path fill="#fcfcf9" d="M11 10V23L53 54V41Z" />
    </svg>
  )
}

import styles from './Icon.module.css'

export type IconRotation = 0 | 90 | 180 | 270

interface IconProps {
  src: string
  size?: number
  rotate?: IconRotation
  className?: string
}

/** Decorative icon from the design's exported SVGs. */
export function Icon({ src, size = 24, rotate = 0, className }: IconProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={[styles.icon, rotate ? styles[`rotate${rotate}`] : '', className ?? '']
        .filter(Boolean)
        .join(' ')}
    />
  )
}

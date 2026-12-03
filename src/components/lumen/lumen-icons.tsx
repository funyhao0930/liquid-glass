'use client'

import type { CSSProperties } from 'react'
import type { GlassIconSet } from '../liquid-glass/glass-layer'
import { PixelIcon, type PixelIconName } from './pixel-icon'

// Lumen's dot-matrix icons for the kit's places (GlassIconContext). Sized by the class the kit
// gives each place; where it gives none, by the place's own `[&_svg]` rule or 1em.
const dots =
  (name: PixelIconName, style?: CSSProperties) =>
  ({ className }: { className?: string }) => <PixelIcon name={name} size={16} animated={false} className={className} style={style} />

/** A ring of eight dots, lit one after another: Lumen's "working…" (spins with the kit's data-glass-spin). */
function DotSpinner({ className }: { className?: string }) {
  const dotsInRing = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2
    return { x: 50 + Math.cos(a) * 34 - 8, y: 50 + Math.sin(a) * 34 - 8, o: 0.2 + (0.8 * (i + 1)) / 8 }
  })
  return (
    <svg viewBox="0 0 100 100" width={16} height={16} aria-hidden focusable={false} className={className} data-glass-spin="">
      {dotsInRing.map((d, i) => (
        <rect key={i} x={d.x} y={d.y} width={16} height={16} rx={4.5} fill="currentColor" opacity={d.o} />
      ))}
    </svg>
  )
}

export const LUMEN_ICONS: GlassIconSet = {
  'arrow-right': dots('arrow-right'),
  check: dots('check'),
  'chevron-down': dots('chevron-down'),
  'chevron-up': dots('chevron-down', { rotate: '180deg' }),
  'chevron-right': dots('chevron-right'),
  close: dots('close'),
  search: dots('search'),
  expand: dots('plus'),
  spinner: DotSpinner,
}

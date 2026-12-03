'use client'

import type { CSSProperties, ReactElement } from 'react'

/** kind: "on" (default) lit, "off" dim, "tw" lit and twinkling (phase = animation offset). */
type PixelKind = 'on' | 'off' | 'tw'
type PixelDot = readonly [x: number, y: number, kind?: PixelKind, phase?: number]
export interface PixelIconData {
  /** Grid size (n x n). */
  readonly n: number
  readonly px: readonly PixelDot[]
}

function moonIcon(): PixelIconData {
  const px: PixelDot[] = []
  const N = 17
  const C = 8
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if ((x - C) * (x - C) + (y - C) * (y - C) > 6.4 * 6.4) continue
      const shade = (x - 11.2) * (x - 11.2) + (y - 5.8) * (y - 5.8) <= 5.6 * 5.6
      px.push([x, y, shade ? 'off' : 'on'])
    }
  }
  ;([[14, 0], [13, 1], [14, 1], [15, 1], [14, 2], [11, 1], [16, 4]] as const).forEach((p, i) => {
    px.push([p[0], p[1], 'tw', i])
  })
  return { n: N, px }
}

function sunIcon(): PixelIconData {
  const px: PixelDot[] = []
  const N = 17
  const C = 8
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if ((x - C) * (x - C) + (y - C) * (y - C) <= 3.7 * 3.7) px.push([x, y, 'on'])
    }
  }
  const rays = [
    [[8, 1], [8, 2], [8, 3]], [[13, 8], [14, 8], [15, 8]], [[8, 13], [8, 14], [8, 15]], [[1, 8], [2, 8], [3, 8]],
    [[12, 4], [13, 3]], [[12, 12], [13, 13]], [[4, 12], [3, 13]], [[4, 4], [3, 3]],
  ] as const
  rays.forEach((ray, ri) => {
    ray.forEach((p) => px.push([p[0], p[1], 'tw', ri]))
  })
  return { n: N, px }
}

/** Build an icon from rows of "#" (lit) and "." (empty). */
function artIcon(rows: readonly string[]): PixelIconData {
  const px: PixelDot[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === '#') px.push([x, y, 'on'])
  })
  return { n: rows.length, px }
}

function sparkIcon(): PixelIconData {
  const px: PixelDot[] = []
  const c = 5
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 11; x++) {
      const dx = Math.abs(x - c)
      const dy = Math.abs(y - c)
      if (((dx === 0 || dy === 0) && dx + dy <= 5) || (dx === 1 && dy === 1)) {
        px.push([x, y, dx + dy >= 4 ? 'tw' : 'on', dx + dy])
      }
    }
  }
  return { n: 11, px }
}

function closeIcon(): PixelIconData {
  const px: PixelDot[] = []
  for (let i = 2; i <= 8; i++) {
    px.push([i, i, 'on'])
    if (i !== 5) px.push([10 - i, i, 'on'])
  }
  return { n: 11, px }
}

export const PIXEL_ICONS = {
  moon: moonIcon(),
  sun: sunIcon(),
  spark: sparkIcon(),
  close: closeIcon(),
  check: artIcon([
    '...........',
    '...........',
    '.........#.',
    '........##.',
    '.......##..',
    '.#....##...',
    '.##..##....',
    '..####.....',
    '...##......',
    '...........',
    '...........'
  ]),
  plus: artIcon([
    '...........',
    '.....#.....',
    '.....#.....',
    '.....#.....',
    '.....#.....',
    '.#########.',
    '.....#.....',
    '.....#.....',
    '.....#.....',
    '.....#.....',
    '...........'
  ]),
  bell: artIcon([
    '...........',
    '.....#.....',
    '...#####...',
    '..#######..',
    '..#######..',
    '..#######..',
    '..#######..',
    '.#########.',
    '...........',
    '....###....',
    '...........'
  ]),
  'home': artIcon([
    '.....#.....',
    '....#.#....',
    '...#...#...',
    '..#.....#..',
    '.#.......#.',
    '..#.....#..',
    '..#.....#..',
    '..#.###.#..',
    '..#.#.#.#..',
    '..#.#.#.#..',
    '..###.###..'
  ]),
  'search': artIcon([
    '...........',
    '...###.....',
    '..#...#....',
    '.#.....#...',
    '.#.....#...',
    '.#.....#...',
    '..#...#....',
    '...###.#...',
    '........#..',
    '.........#.',
    '...........'
  ]),
  'settings': artIcon([
    '....###....',
    '.##.###.##.',
    '.#########.',
    '..##...##..',
    '###.....###',
    '###.....###',
    '###.....###',
    '..##...##..',
    '.#########.',
    '.##.###.##.',
    '....###....'
  ]),
  'user': artIcon([
    '...........',
    '....###....',
    '...#####...',
    '...#####...',
    '...#####...',
    '....###....',
    '...........',
    '..#######..',
    '.#########.',
    '.#########.',
    '...........'
  ]),
  'clock': artIcon([
    '...#####...',
    '..#.....#..',
    '.#...#...#.',
    '#....#....#',
    '#....#....#',
    '#....###..#',
    '#.........#',
    '#.........#',
    '.#.......#.',
    '..#.....#..',
    '...#####...'
  ]),
  'pin': artIcon([
    '...........',
    '...#####...',
    '..#.....#..',
    '.#..###..#.',
    '.#..#.#..#.',
    '.#..###..#.',
    '..#.....#..',
    '...#...#...',
    '....#.#....',
    '.....#.....',
    '...........'
  ]),
  'calendar': artIcon([
    '...........',
    '...#...#...',
    '.#########.',
    '.#.......#.',
    '.#########.',
    '.#.......#.',
    '.#.#.#.#.#.',
    '.#.......#.',
    '.#.#.#.#.#.',
    '.#.......#.',
    '.#########.'
  ]),
  'arrow-left': artIcon([
    '...........',
    '...........',
    '....#......',
    '...#.......',
    '..#........',
    '.#########.',
    '..#........',
    '...#.......',
    '....#......',
    '...........',
    '...........'
  ]),
  'arrow-right': artIcon([
    '...........',
    '...........',
    '......#....',
    '.......#...',
    '........#..',
    '.#########.',
    '........#..',
    '.......#...',
    '......#....',
    '...........',
    '...........'
  ]),
  'play': artIcon([
    '...........',
    '...#.......',
    '...##......',
    '...###.....',
    '...####....',
    '...#####...',
    '...####....',
    '...###.....',
    '...##......',
    '...#.......',
    '...........'
  ]),
  'pause': artIcon([
    '...........',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '..##...##..',
    '...........'
  ]),
  'volume': artIcon([
    '...........',
    '....#......',
    '...##...#..',
    '.####.#..#.',
    '.####..#.#.',
    '.####..#.#.',
    '.####..#.#.',
    '.####.#..#.',
    '...##...#..',
    '....#......',
    '...........'
  ]),
  'chevron-down': artIcon([
    '...........',
    '...........',
    '...........',
    '.#.......#.',
    '..#.....#..',
    '...#...#...',
    '....#.#....',
    '.....#.....',
    '...........',
    '...........',
    '...........'
  ]),
  'alert': artIcon([
    '...........',
    '.....#.....',
    '....#.#....',
    '....#.#....',
    '...#.#.#...',
    '...#.#.#...',
    '..#..#..#..',
    '..#.....#..',
    '.#...#...#.',
    '.#########.',
    '...........'
  ]),
  'info': artIcon([
    '...#####...',
    '..#.....#..',
    '.#...#...#.',
    '#.........#',
    '#....#....#',
    '#....#....#',
    '#....#....#',
    '#....#....#',
    '.#.......#.',
    '..#.....#..',
    '...#####...'
  ]),
  'chevron-right': artIcon([
    '...........',
    '...#.......',
    '....#......',
    '.....#.....',
    '......#....',
    '.......#...',
    '......#....',
    '.....#.....',
    '....#......',
    '...#.......',
    '...........'
  ]),
  'more': artIcon([
    '...........',
    '...........',
    '...........',
    '...........',
    '.#...#...#.',
    '###.###.###',
    '.#...#...#.',
    '...........',
    '...........',
    '...........',
    '...........'
  ]),
  'trash': artIcon([
    '....###....',
    '.#########.',
    '...........',
    '..#.....#..',
    '..#.#.#.#..',
    '..#.#.#.#..',
    '..#.#.#.#..',
    '..#.#.#.#..',
    '..#.#.#.#..',
    '..#.....#..',
    '...#####...'
  ]),
  'edit': artIcon([
    '........##.',
    '.......#..#',
    '......#..#.',
    '.....#..#..',
    '....#..#...',
    '...#..#....',
    '..#..#.....',
    '.#..#......',
    '.#.#.......',
    '.##........',
    '...........'
  ]),
} as const satisfies Record<string, PixelIconData>

export type PixelIconName = keyof typeof PIXEL_ICONS

export interface PixelIconProps {
  name: PixelIconName
  /** Rendered size in px. */
  size?: number
  /** Twinkling dots animate (default true). */
  animated?: boolean
  /** Accessible name; without it the icon is decorative (aria-hidden). */
  title?: string
  className?: string
  style?: CSSProperties
}

export function PixelIcon({
  name,
  size = 32,
  animated = true,
  title,
  className,
  style,
}: PixelIconProps): ReactElement {
  const icon: PixelIconData = PIXEL_ICONS[name] ?? PIXEL_ICONS.sun
  const cell = 100 / icon.n
  const d = cell * 0.78
  const off = (cell - d) / 2
  const r = d * 0.28
  const a11y = title
    ? ({ role: 'img', 'aria-label': title } as const)
    : ({ 'aria-hidden': true, focusable: false } as const)
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={style}
      {...a11y}
    >
      {icon.px.map((p, i) => {
        const tw = p[2] === 'tw'
        return (
          <rect
            key={i}
            className={
              (p[2] === 'off' ? 'lumen-px-off' : 'lumen-px-on') + (tw && animated ? ' lumen-px-tw' : '')
            }
            x={p[0] * cell + off}
            y={p[1] * cell + off}
            width={d}
            height={d}
            rx={r}
            style={tw ? { animationDelay: `${-(p[3] ?? 0) * 0.3}s` } : undefined}
          />
        )
      })}
    </svg>
  )
}

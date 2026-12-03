'use client'

// ThemeToggle: Lumen's night/day switch. A glass knob (the kit's GlassLayer, held in place with
// `pull={false}`) slides in a sunken well; on it a dot-matrix moon breaks apart and gathers into
// a sun. Dragging it carries the page's light with it: the rim light of every glass on the page
// turns counter-clockwise from the moon's 200° to the sun's 20° and its colour fades from
// blue-violet to amber, pushed to both renderers (the WebGL engine and the three.js controls)
// every frame. Once it rests and the page's theme matches, the light is handed back to the
// theme's CSS (--glass-light-*). Switch the theme in `onChange` (Lumen.setTheme in the bundle).

import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { getGlassEngine } from '../liquid-glass/engine'
import { GlassLayer } from '../liquid-glass/glass-layer'
import { lumenControls } from '../liquid-glass/controls/glass/tokens'
import { PIXEL_ICONS } from './pixel-icon'

type Rgba = [number, number, number, number]
type Dot = readonly [number, number, ('on' | 'off' | 'tw')?, number?]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const mix = (a: Rgba, b: Rgba, t: number): Rgba => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)]
const rgba = (c: Rgba) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${+c[3].toFixed(3)})`
const hex = (c: Rgba) => '#' + [0, 1, 2].map((i) => (Math.round(clamp(c[i], 0, 255)) | 0).toString(16).padStart(2, '0')).join('')
const WHITE: Rgba = [255, 255, 255, 1]

/** Critically damped or underdamped spring, exact over dt (k stiffness, c damping). */
function springStep(x: number, v: number, target: number, k: number, c: number, dt: number): [number, number] {
  const w = Math.sqrt(k)
  const z = c / (2 * w)
  const d = x - target
  if (z > 0.9995) {
    const b = v + w * d
    const e = Math.exp(-w * dt)
    return [target + (d + b * dt) * e, (v - w * b * dt) * e]
  }
  const wd = w * Math.sqrt(1 - z * z)
  const bb = (v + z * w * d) / wd
  const ee = Math.exp(-z * w * dt)
  const co = Math.cos(wd * dt)
  const si = Math.sin(wd * dt)
  const off = (d * co + bb * si) * ee
  return [target + off, ee * wd * (bb * co - d * si) - z * w * off]
}

// Springs (stiffness, damping): the knob settling like liquid-glass's Switch (ω 15, ζ 0.7), the
// knob held under the finger (ω 40, ζ ≈ 1), and the light, softer, so it lags and overshoots a little.
const KNOB: [number, number] = [225, 21]
const DRAG: [number, number] = [1600, 79.92]
const RIM: [number, number] = [110, 13]
const FLING = 0.12 // seconds of release velocity projected to choose the end
const FRAME_MAX = 0.1

// The moon's dots matched to the sun's, both sorted by angle around the centre, each with a
// random detour and a small delay, so the moon scatters and gathers into the sun.
const PARTICLES = (() => {
  const C = 8
  const byAngle = (arr: readonly Dot[]) => arr.slice().sort((a, b) => Math.atan2(a[1] - C, a[0] - C) - Math.atan2(b[1] - C, b[0] - C))
  const S = byAngle(PIXEL_ICONS.moon.px as readonly Dot[])
  const T = byAngle(PIXEL_ICONS.sun.px as readonly Dot[])
  const n = Math.max(S.length, T.length)
  const seenS = new Set<Dot>()
  const seenT = new Set<Dot>()
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647), seed / 2147483647)
  return Array.from({ length: n }, (_, i) => {
    const s = S[Math.floor((i * S.length) / n)]
    const t = T[Math.floor((i * T.length) / n)]
    const ang = rnd() * Math.PI * 2
    const rr = 2 + rnd() * 4.5
    const sa = seenS.has(s) ? 0 : (seenS.add(s), 1)
    const ta = seenT.has(t) ? 0 : (seenT.add(t), 1)
    return { s, t, sa, ta, dx: Math.cos(ang) * rr, dy: Math.sin(ang) * rr, delay: rnd() * 0.28 }
  })
})()

const twinkle = (p: Dot, time: number) => (p[2] === 'tw' ? 0.55 + 0.45 * Math.sin(time * 2.6 + (p[3] ?? 0) * 1.3) : 1)

// Night and day as the toggle paints them (Lumen's tokens; read from <html> when Lumen is on).
const PALETTE = {
  night: { well: [8, 9, 11, 1] as Rgba, on: [246, 246, 255, 1] as Rgba, off: [255, 255, 255, 0.13] as Rgba, light: [143, 140, 255, 1] as Rgba },
  day: { well: [227, 225, 220, 1] as Rgba, on: [58, 56, 52, 1] as Rgba, off: [58, 56, 52, 0.14] as Rgba, light: [255, 165, 15, 1] as Rgba },
}
const NIGHT_ANGLE = 200
const DAY_ANGLE = 20

function parseColor(str: string, ctx: CanvasRenderingContext2D): Rgba | null {
  if (!str.trim()) return null
  ctx.fillStyle = '#010203'
  ctx.fillStyle = str.trim()
  const v = String(ctx.fillStyle)
  if (v === '#010203') return null
  if (v.startsWith('#')) return [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16), 1]
  const m = /rgba?\(([^)]+)\)/.exec(v)
  if (!m) return null
  const p = m[1].split(',').map(parseFloat)
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]
}

export interface ThemeToggleProps {
  /** Day (light) when true. Leave out for an uncontrolled toggle and use `defaultChecked`. */
  checked?: boolean
  defaultChecked?: boolean
  /** Called when it settles on a side: switch the page's theme here. */
  onChange?: (day: boolean) => void
  /** 0 (night) … 1 (day) while it moves. */
  onProgress?: (p: number) => void
  size?: 'md' | 'sm'
  /** Accessible name (default 淺色模式). */
  label?: string
  disabled?: boolean
  /** Carry the page's light along while it moves (default true). */
  drivesLight?: boolean
  className?: string
  style?: CSSProperties
}

export function ThemeToggle({
  checked,
  defaultChecked,
  onChange,
  onProgress,
  size = 'md',
  label = '淺色模式',
  disabled,
  drivesLight = true,
  className,
  style,
}: ThemeToggleProps) {
  const controlled = checked !== undefined
  const [own, setOwn] = useState(!!defaultChecked)
  const isOn = controlled ? !!checked : own
  const btnRef = useRef<HTMLButtonElement>(null)
  const knobRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wellRefs = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const latest = useRef({ checked, onChange, onProgress, drivesLight, controlled })
  latest.current = { checked, onChange, onProgress, drivesLight, controlled }
  const api = useRef<{ setTarget: (on: boolean, animate: boolean) => void } | null>(null)
  const initial = useRef(isOn)

  useEffect(() => {
    const btn = btnRef.current!
    const knob = knobRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const forced = window.matchMedia?.('(forced-colors: active)')
    const GE = getGlassEngine()

    // Colours: Lumen's tokens from the page when present, otherwise the built-in ones.
    const pal = { night: { ...PALETTE.night }, day: { ...PALETTE.day } }
    const readPalette = () => {
      const st = getComputedStyle(document.documentElement)
      const moon = parseColor(st.getPropertyValue('--lumen-moon'), ctx)
      const sun = parseColor(st.getPropertyValue('--lumen-sun'), ctx)
      if (moon) pal.night.light = moon
      if (sun) pal.day.light = sun
    }
    readPalette()
    let ink: Rgba | null = null
    const readInk = () => {
      if (!forced?.matches) return void (ink = null)
      const probe = document.createElement('span')
      probe.style.color = 'CanvasText'
      document.body.appendChild(probe)
      ink = parseColor(getComputedStyle(probe).color, ctx) ?? [0, 0, 0, 1]
      probe.remove()
    }
    readInk()
    forced?.addEventListener('change', readInk)

    let travel = 1
    let x = 0
    let vx = 0
    let target = 0
    let finger = 0
    let dragging = false
    let pressed = false
    let startX = 0
    let startPos = 0
    let lastT = 0
    let lastPX = 0
    let dragV = 0
    let lastP = -1
    let raf = 0
    let prev = 0
    let cssSize = 64
    // The light always turns counter-clockwise: where this move set out from (origin) and the
    // angle it rested at there (base). From night: base − 180°·e(p); from day: base − 180°·(1 − e(p)).
    let origin: 'night' | 'day' = initial.current ? 'day' : 'night'
    let base = initial.current ? DAY_ANGLE : NIGHT_ANGLE
    let rimAngle = base
    let rimVel = 0
    let lightHeld = false
    let light = { back: 0.2, strength: 1, follow: 0.5 }

    const placeKnob = () => (knob.style.transform = `translateX(${x.toFixed(2)}px)`)
    const stepKnob = (dt: number) => {
      const goal = dragging ? finger : target
      if (reduce) {
        x = goal
        vx = 0
      } else {
        const sp = dragging ? DRAG : KNOB
        ;[x, vx] = springStep(x, vx, goal, sp[0], sp[1], dt)
        if (!dragging && Math.abs(x - goal) < 0.05 && Math.abs(vx) < 1) {
          x = goal
          vx = 0
        }
      }
      placeKnob()
      return dragging || x !== goal || vx !== 0
    }
    // The engine moves the knob on its own frame, so the glass is drawn where the knob is.
    let driving: (() => void) | null = null
    const kick = () => {
      if (!GE || driving) return
      driving = GE.drive((dt) => {
        const busy = stepKnob(dt)
        if (!busy) driving = null
        return busy
      })
    }

    const measure = () => {
      const pad = parseFloat(getComputedStyle(knob).left) || 8
      travel = Math.max(1, btn.clientWidth - 2 * pad - knob.offsetWidth)
      cssSize = canvas.clientWidth || 64
      const dpr = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(cssSize * dpr)
      canvas.height = Math.round(cssSize * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const colorOf = (p: Dot, side: 'night' | 'day'): Rgba => {
      if (ink) return p[2] === 'off' ? [0, 0, 0, 0] : ink
      return p[2] === 'off' ? pal[side].off : pal[side].on
    }
    const drawIcon = (p: number, time: number) => {
      const CELL = cssSize / 17
      const DOT = CELL * 0.78
      ctx.clearRect(0, 0, cssSize, cssSize)
      for (const q of PARTICLES) {
        const e = easeInOut(clamp((p - q.delay) / (1 - 0.28)))
        const bump = Math.sin(Math.PI * e)
        const px = lerp(q.s[0], q.t[0], e) + q.dx * bump
        const py = lerp(q.s[1], q.t[1], e) + q.dy * bump
        const col = mix(colorOf(q.s, 'night'), colorOf(q.t, 'day'), Math.min(1, e * 1.4))
        const tw = reduce ? 0 : time
        const a = lerp(q.sa * twinkle(q.s, tw), q.ta * twinkle(q.t, tw), e) * col[3]
        if (a <= 0.003) continue
        const s = DOT * (1 - 0.35 * bump)
        const cx0 = (px + 0.5) * CELL
        const cy0 = (py + 0.5) * CELL
        ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${Math.min(1, a)})`
        ctx.beginPath()
        if (ctx.roundRect) ctx.roundRect(cx0 - s / 2, cy0 - s / 2, s, s, s * 0.28)
        else ctx.rect(cx0 - s / 2, cy0 - s / 2, s, s)
        ctx.fill()
      }
    }

    const paint = (p: number) => {
      const t = smooth(0.22, 0.78, p)
      btn.style.backgroundColor = rgba(mix(pal.night.well, pal.day.well, t))
      wellRefs[0].current!.style.opacity = String(1 - t)
      wellRefs[1].current!.style.opacity = String(t)
    }

    // The page's light while the toggle moves; given back to the theme once it rests there.
    const pushLight = (p: number) => {
      const t = smooth(0.22, 0.78, p)
      const flash = Math.pow(Math.sin(Math.PI * p), 2) * 0.45
      const color = hex(mix(mix(pal.night.light, pal.day.light, t), WHITE, flash))
      const s = { angle: rimAngle, color, ...light }
      GE?.setSource(s)
      lumenControls.source = s
      lumenControls.changed()
      lightHeld = true
    }
    const releaseLight = () => {
      GE?.setSource(null)
      lumenControls.source = null
      lumenControls.changed()
      lightHeld = false
    }
    const readLight = () => {
      const st = getComputedStyle(document.documentElement)
      const num = (name: string, d: number) => {
        const v = parseFloat(st.getPropertyValue(name))
        return Number.isFinite(v) ? v : d
      }
      light = { back: num('--glass-light-back', 0.2), strength: num('--glass-light-strength', 1), follow: num('--glass-light-follow', 0.5) }
      readPalette()
    }

    const commit = (on: boolean) => {
      target = on ? travel : 0
      if (reduce) {
        x = target
        vx = 0
        placeKnob()
      }
      kick()
      const l = latest.current
      if (!l.controlled) setOwn(on)
      l.onChange?.(on)
      if (l.controlled) {
        // Controlled: if the parent keeps the old value, glide back to it.
        setTimeout(() => {
          const cur = latest.current.checked
          if (cur !== undefined && !!cur !== on) api.current?.setTarget(!!cur, true)
        }, 0)
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(FRAME_MAX, (now - (prev || now)) / 1000)
      prev = now
      if (!GE) stepKnob(dt)
      const resting = !dragging && x === target && vx === 0
      // Resting at the other end: set out from here next time, the base turned 180° further.
      if (resting) {
        const end = target > 0 ? 'day' : 'night'
        if (end !== origin) {
          origin = end
          base -= 180
          if (base < -360) {
            base += 360
            rimAngle += 360
          }
        }
      }
      const e = easeInOut(clamp(x / travel))
      const aTarget = origin === 'night' ? base - 180 * e : base - 180 * (1 - e)
      if (reduce) {
        rimAngle = aTarget
        rimVel = 0
      } else {
        ;[rimAngle, rimVel] = springStep(rimAngle, rimVel, aTarget, RIM[0], RIM[1], dt)
        if (Math.abs(aTarget - rimAngle) < 0.01 && Math.abs(rimVel) < 0.05) {
          rimAngle = aTarget
          rimVel = 0
        }
      }
      const p = clamp(x / travel)
      const moving = !resting || rimAngle !== aTarget
      if (Math.abs(p - lastP) > 0.0004) {
        paint(p)
        if (lastP >= 0) latest.current.onProgress?.(p)
        lastP = p
      }
      if (latest.current.drivesLight) {
        if (moving) {
          if (!lightHeld) readLight()
          pushLight(p)
        } else if (lightHeld) {
          // Give the light back once the page's theme is the side it rests on.
          const pageDay = document.documentElement.getAttribute('data-theme') !== 'dark'
          if (pageDay === target > 0) releaseLight()
        }
      } else if (lightHeld) releaseLight()
      drawIcon(p, now / 1000)
      raf = requestAnimationFrame(frame)
    }

    const rubber = (v: number) => (v < 0 ? v * 0.3 : v > travel ? travel + (v - travel) * 0.3 : v)
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || btn.disabled) return
      try {
        btn.setPointerCapture(e.pointerId)
      } catch {
        /* synthetic events */
      }
      pressed = true
      startX = e.clientX
      startPos = x
      lastT = e.timeStamp
      lastPX = e.clientX
      dragV = 0
    }
    const onMove = (e: PointerEvent) => {
      if (!pressed) return
      const dx = e.clientX - startX
      if (!dragging && Math.abs(dx) > 3) {
        dragging = true
        btn.setAttribute('data-dragging', '')
      }
      if (!dragging) return
      const dt = Math.max(1, e.timeStamp - lastT)
      dragV = lerp(dragV, ((e.clientX - lastPX) / dt) * 1000, 0.5)
      lastT = e.timeStamp
      lastPX = e.clientX
      finger = rubber(startPos + dx)
      kick()
    }
    const onUp = (e: PointerEvent) => {
      if (!pressed) return
      pressed = false
      if (dragging) {
        dragging = false
        btn.removeAttribute('data-dragging')
        vx = dragV
        commit(x + dragV * FLING > travel / 2)
      } else if (e.type === 'pointerup') commit(target === 0)
    }
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) commit(target === 0) // keyboard (Enter / Space)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && target === 0) {
        commit(true)
        e.preventDefault()
      }
      if (e.key === 'ArrowLeft' && target !== 0) {
        commit(false)
        e.preventDefault()
      }
    }
    const ro = new ResizeObserver(() => {
      const on = target > 0
      measure()
      target = on ? travel : 0
      x = target
      lastP = -1
      placeKnob()
    })

    btn.addEventListener('pointerdown', onDown)
    btn.addEventListener('pointermove', onMove)
    btn.addEventListener('pointerup', onUp)
    btn.addEventListener('pointercancel', onUp)
    btn.addEventListener('click', onClick)
    btn.addEventListener('keydown', onKey)
    ro.observe(btn)

    measure()
    target = initial.current ? travel : 0
    x = target
    placeKnob()
    raf = requestAnimationFrame(frame)

    api.current = {
      setTarget(on, animate) {
        target = on ? travel : 0
        if (!animate || reduce) {
          x = target
          vx = 0
          placeKnob()
        } else kick()
      },
    }
    return () => {
      cancelAnimationFrame(raf)
      driving?.()
      ro.disconnect()
      forced?.removeEventListener('change', readInk)
      btn.removeEventListener('pointerdown', onDown)
      btn.removeEventListener('pointermove', onMove)
      btn.removeEventListener('pointerup', onUp)
      btn.removeEventListener('pointercancel', onUp)
      btn.removeEventListener('click', onClick)
      btn.removeEventListener('keydown', onKey)
      if (lightHeld) releaseLight()
      api.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  // Controlled: follow `checked` when the parent changes it.
  useEffect(() => {
    if (controlled) api.current?.setTarget(!!checked, true)
  }, [controlled, checked])

  return (
    <button
      ref={btnRef}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={disabled}
      className={['lumen-toggle', `lumen-toggle-${size}`, className].filter(Boolean).join(' ')}
      style={style}
    >
      <span ref={wellRefs[0]} className="lumen-toggle-well" data-side="night" aria-hidden />
      <span ref={wellRefs[1]} className="lumen-toggle-well" data-side="day" aria-hidden />
      <span ref={knobRef} className="lumen-toggle-knob" data-glass-host="" aria-hidden>
        <GlassLayer pull={false} />
        <canvas ref={canvasRef} className="lumen-toggle-icon" />
      </span>
    </button>
  )
}

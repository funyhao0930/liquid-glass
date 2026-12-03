// The Lumen Liquid Glass bundle: the whole kit, Lumen's look and React 19 in one script that
// puts everything on `window.Lumen` (built by `pnpm build:lumen`, see vite.lumen.config.ts).
// Pages that load it never touch window.React: they build elements with Lumen.React and mount
// them with Lumen.createRoot, so the React a host page may bring (18) never meets these components.
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { createRoot } from 'react-dom/client'

import css from './styles.css?inline'
import { getGlassEngine } from '../src/components/liquid-glass/engine'
import { lumenControls } from '../src/components/liquid-glass/controls/glass/tokens'
import { GlassIconContext } from '../src/components/liquid-glass/glass-layer'
import { LUMEN_ICONS } from '../src/components/lumen/lumen-icons'

export * from '../src/components/liquid-glass'
// The kit's index leaves these out (each is installed on its own); the bundle carries them all.
export * from '../src/components/liquid-glass/glass-accordion'
export * from '../src/components/liquid-glass/glass-button-group'
export * from '../src/components/liquid-glass/glass-dialog'
export * from '../src/components/liquid-glass/glass-dropdown-menu'
export * from '../src/components/liquid-glass/glass-menu'
export * from '../src/components/liquid-glass/glass-popover'
export * from '../src/components/liquid-glass/glass-search'
export * from '../src/components/liquid-glass/glass-select'
export * from '../src/components/liquid-glass/glass-toast'
import { RangeSlider as LiquidRangeSlider, type RangeSliderProps } from '../src/components/liquid-glass/controls/RangeSlider'
export { Switch } from '../src/components/liquid-glass/controls/Switch'
export { Checkbox } from '../src/components/liquid-glass/controls/Checkbox'
export { PixelIcon, PIXEL_ICONS } from '../src/components/lumen/pixel-icon'
export { PixelDisplay } from '../src/components/lumen/pixel-display'
export { ThemeToggle } from '../src/components/lumen/theme-toggle'
export { LUMEN_ICONS } from '../src/components/lumen/lumen-icons'

export { React, ReactDOM, createRoot }

/** Lumen's held slider glass, in the slider's design units: about 80% of liquid's 245 × 120 (tuned by eye). */
export const LUMEN_SLIDER_PRESSED = { w: 197, h: 98 }

/** liquid's RangeSlider with Lumen's smaller held glass; a `pressedSize` you pass still wins. */
export function RangeSlider(props: RangeSliderProps) {
  return React.createElement(LiquidRangeSlider, { pressedSize: LUMEN_SLIDER_PRESSED, ...props })
}

const FONTS = 'https://fonts.googleapis.com/css2?family=Doto:wght@400..900&family=Geist+Mono:wght@400..600&family=Instrument+Sans:wght@400..700&display=swap'

// Styles and fonts go in once, when the script loads.
if (typeof document !== 'undefined' && !document.getElementById('lumen-liquid-glass')) {
  const style = document.createElement('style')
  style.id = 'lumen-liquid-glass'
  style.textContent = css
  document.head.appendChild(style)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = FONTS
  document.head.appendChild(link)
}

export type LumenTheme = 'night' | 'day'

// Lumen's warm palette for the three.js controls (Switch, RangeSlider, Checkbox): the track is
// the sunken well, "on" is the light of the theme.
lumenControls.tokens = {
  dark: {
    surface: '#101114',
    track: '#24252c',
    accent: '#8f8cff',
    accentDeep: '#4b47c9',
    frostCenter: '#2c2d35',
    frostEdge: '#1b1c22',
    text: '#ecebf2',
    textMuted: '#a3a4ab',
  },
  light: {
    surface: '#e8e6e1',
    track: '#cfccc5',
    accent: '#ffa50f',
    accentDeep: '#a55400',
    frostCenter: '#fbf8f1',
    frostEdge: '#e6e2d9',
    text: '#24221f',
    textMuted: '#5c5a55',
  },
}

/**
 * Turns Lumen on for the page and keeps whatever `data-theme` it already has (dark = night,
 * light = day; none = night). lumen.css sets color-scheme from it, so a host that flips
 * `data-theme` itself (a design-system page) switches night and day without calling setTheme.
 */
export function enable() {
  const html = document.documentElement
  html.setAttribute('data-lumen', '')
  if (!html.hasAttribute('data-theme')) html.setAttribute('data-theme', 'dark')
  lumenControls.changed()
}

/** Turns Lumen on for the page and picks night (dark) or day (light). */
export function setTheme(theme: LumenTheme) {
  const html = document.documentElement
  html.setAttribute('data-lumen', '')
  html.setAttribute('data-theme', theme === 'night' ? 'dark' : 'light')
  lumenControls.changed()
}

/** The theme the page is in now. */
export function theme(): LumenTheme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'night' : 'day'
}

/**
 * Sets the light by hand, over the theme's (a theme switch being dragged): Lumen's angle
 * (0° up, clockwise) and a colour. `null` gives the light back to the theme.
 */
export function setLight(light: { angle: number; color: string; back?: number; strength?: number; follow?: number } | null) {
  getGlassEngine()?.setSource(light)
  lumenControls.source = light
  lumenControls.changed()
}

/** Lumen's dot-matrix icons in the kit's places (arrow, check, chevrons, search…) for everything inside. */
export function LumenIcons({ children }: { children?: React.ReactNode }) {
  return React.createElement(GlassIconContext.Provider, { value: LUMEN_ICONS }, children)
}

/** Mounts `element` into `el` with this bundle's React, inside LumenIcons. */
export function render(el: Element, element: React.ReactNode) {
  const root = createRoot(el)
  root.render(React.createElement(LumenIcons, null, element))
  return root
}

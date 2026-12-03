// Builds the Lumen Liquid Glass bundle: one IIFE script (`window.Lumen`) with React 19, the kit,
// UI SDK, three and the CSS inlined, for the design system page that loads a single script.
//   pnpm build:lumen  →  design-system/project/components/bundle.js
import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [tailwindcss(), viteReact()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'design-system/project/components',
    emptyOutDir: false,
    copyPublicDir: false,
    sourcemap: false,
    lib: {
      entry: 'lumen-bundle/entry.tsx',
      name: 'Lumen',
      formats: ['iife'],
      fileName: () => 'bundle.js',
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Single-page static build. `npm run build` writes everything to /dist.
// BASE is the sub-path GitHub Pages serves a project repo from
// (https://moh8833011-blip.github.io/novera/). If the site moves to its own
// domain later, set BASE back to '/'.
const BASE = '/'

// Fonts and brand images live in /public and are referenced by absolute path
// in CSS, which Vite does not rebase on its own. This rewrites them to BASE.
function publicPathsToBase() {
  return {
    name: 'public-paths-to-base',
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle)) {
        if (f.type === 'asset' && f.fileName.endsWith('.css')) {
          f.source = String(f.source).replace(
            /url\((['"]?)\/(fonts|brand)\//g,
            (m, q, dir) => `url(${q}${BASE}${dir}/`
          )
        }
      }
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), publicPathsToBase()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})

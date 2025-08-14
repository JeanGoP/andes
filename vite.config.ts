import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Plugin to handle figma:asset imports
function figmaAssetPlugin() {
  return {
    name: 'figma-asset-plugin',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        return id
      }
    },
    load(id: string) {
      if (id.startsWith('figma:asset/')) {
        // Extract asset ID for variation
        const assetId = id.replace('figma:asset/', '').replace('.png', '')
        const hash = assetId.slice(-6) // Use last 6 chars for variation
        
        // Generate colors based on hash
        const hue = parseInt(hash.slice(0, 2), 16) % 360
        const saturation = 40 + (parseInt(hash.slice(2, 4), 16) % 40)
        const lightness = 30 + (parseInt(hash.slice(4, 6), 16) % 40)
        
        const primaryColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`
        const secondaryColor = `hsl(${(hue + 60) % 360}, ${saturation}%, ${lightness + 20}%)`
        
        // Create motorcycle-like SVG placeholder
        const motorcycleSvg = `data:image/svg+xml;base64,${Buffer.from(`
          <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="grad${hash}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
                <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="#f8fafc"/>
            <!-- Motorcycle silhouette -->
            <g transform="translate(50, 80)">
              <!-- Main body -->
              <rect x="80" y="60" width="180" height="40" rx="20" fill="url(#grad${hash})"/>
              <!-- Front wheel -->
              <circle cx="60" cy="120" r="35" fill="#374151" stroke="#1f2937" stroke-width="3"/>
              <circle cx="60" cy="120" r="20" fill="#6b7280"/>
              <!-- Rear wheel -->
              <circle cx="280" cy="120" r="35" fill="#374151" stroke="#1f2937" stroke-width="3"/>
              <circle cx="280" cy="120" r="20" fill="#6b7280"/>
              <!-- Handlebars -->
              <rect x="40" y="45" width="40" height="8" rx="4" fill="#374151"/>
              <!-- Seat -->
              <rect x="120" y="45" width="80" height="20" rx="10" fill="#1f2937"/>
              <!-- Engine -->
              <rect x="140" y="80" width="60" height="30" rx="5" fill="#4b5563"/>
            </g>
            <!-- Brand text -->
            <text x="200" y="250" font-family="Arial, sans-serif" font-size="14" fill="#6b7280" text-anchor="middle" font-weight="bold">MOTOS DE LOS ANDES</text>
            <text x="200" y="270" font-family="Arial, sans-serif" font-size="12" fill="#9ca3af" text-anchor="middle">Imagen de muestra</text>
          </svg>
        `).toString('base64')}`
        return `export default "${motorcycleSvg}"`
      }
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), figmaAssetPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true
  }
})
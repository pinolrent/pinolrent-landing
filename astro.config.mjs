// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Estático: el build deja HTML plano en dist/, sin servidor.
export default defineConfig({
  // Dominio de Cloudflare Pages: lo usan las URL absolutas de og:image y el canonical.
  site: 'https://pinolrent-landing.pages.dev',
  output: 'static',
  vite: {
    // El plugin de Tailwind 4 compila cierra sobre un tipo de Vite distinto al
    // que trae Astro; el cast evita un error de `astro check` que no cambia nada.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
})

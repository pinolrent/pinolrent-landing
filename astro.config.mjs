// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Estático: el build deja HTML plano en dist/, sin servidor.
export default defineConfig({
  // Dominio real del Pages que sirve esta página: de aquí salen el canonical y
  // las URL absolutas de og:image que WhatsApp y Facebook exigen.
  site: 'https://pinolrent-app.pages.dev',
  output: 'static',
  vite: {
    // El plugin de Tailwind 4 compila cierra sobre un tipo de Vite distinto al
    // que trae Astro; el cast evita un error de `astro check` que no cambia nada.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
})

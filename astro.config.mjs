// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Estático: el build deja HTML plano en dist/, sin servidor.
export default defineConfig({
  output: 'static',
  vite: {
    // El plugin de Tailwind 4 compila cierra sobre un tipo de Vite distinto al
    // que trae Astro; el cast evita un error de `astro check` que no cambia nada.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
})

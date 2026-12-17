# AGENTS.md

## Project overview

Landing page for **PinolRent**, the P2P car-rental app (`../pinolrent-app`, API in
`../pinolrent-api`). Sellers publish cars, buyers reserve and pay, an admin validates the payment
proof. This repository is the public page that explains that flow and hands out the Android APK.

**Astro 5 + Tailwind 4**, static output, no database and no server: `npm run build` writes plain
HTML to `dist/`.

```
src/
  pages/index.astro        la página: ordena las secciones y nada más
  layouts/Base.astro       <head>: fuentes, metadatos, favicon, OG; importa el CSS global
  components/              una sección por archivo (ver abajo)
  data/coches.ts           los tres carros de ejemplo y su precio en centavos
  lib/precios.ts           formato US$, días inclusivos, 7% de servicio, validación del rango
  styles/global.css        @theme (tokens) + base + componentes reutilizables
public/assets/             foto de la calle, favicon y logotipo
```

| Componente | Sección |
| --- | --- |
| `Header.astro` | barra pegada, logotipo, navegación, script de la sombra |
| `Portada.astro` | hero: titular, acciones y la calculadora |
| `Calculadora.astro` | tablón de tarifas + su `<script>` (única isla de comportamiento) |
| `Pasos.astro` | los dos caminos, comprador y dueño |
| `Limites.astro` | "Cómo funciona de verdad": los límites reales del producto |
| `Cuadra.astro` | foto a sangre con su leyenda |
| `Descarga.astro` | banda oscura con el APK y las instrucciones |
| `Pie.astro` | pie, en la misma banda oscura |

Docs and UI strings are in Spanish; this file stays in English, like the app repository.

## Setup

```sh
npm install
npm run dev        # http://localhost:4321 con recarga en caliente
npm run build      # dist/ estático
npm run preview    # sirve dist/
npm run check      # astro check: TypeScript de .astro y .ts
```

`npm run check` y `npm run build` tienen que pasar antes de cada commit. Nunca commitees con un
check en rojo.

## Where the truth comes from

Never invent product facts. Each of these is copied from the app repository and must be
re-checked there before it changes on the page:

| Fact on the page | Source |
| --- | --- |
| Service fee 7%, seller deduction 7% | `pinolrent-app/src/utils/reservations.ts` (`SERVICE_FEE_PERCENT`, `SELLER_FEE_PERCENT`) |
| Days are inclusive (same day = 1 day) | `reservationPricing()` in the same file |
| Max 30 days per reservation | `MAX_RESERVATION_NIGHTS` |
| Price format `US$1.234,56` | `src/utils/currency.ts` |
| Reservation states `pending → accepted → confirmed` | `pinolrent-app/AGENTS.md` |
| Notifications are polled in-app; no push, no email | same file, "Notifications" |
| Android APK; iOS only as an unsigned `.ipa` (sign it with Sideloadly) | `pinolrent-app/README.md`, "Build" |
| Version and file sizes in the download block | the last `pinolrent/pinolrent-app` Release, copied into `src/data/descarga.ts` by `scripts/sync-release.mjs` |

If the app changes one of these, change the page in the same pass. A landing page that states a
fee or a platform the app does not have is a bug, not copy.

## The download block is generated

`src/data/descarga.ts` is not hand-written: `scripts/sync-release.mjs` reads
`https://api.github.com/repos/pinolrent/pinolrent-app/releases/latest` and rewrites it with the
version, the apk url, the ipa url and both sizes. It runs as `prebuild`, so `npm run build` always
publishes links that exist; without network or with a Release that has no apk it keeps the previous
file and warns instead of failing. Never edit that file by hand — bump the app, publish the Release,
rebuild the page.

## Design system

The page extends the app's own tokens instead of inventing a second brand. Tokens live in the
`@theme` block of `src/styles/global.css`; use them through utilities (`text-tinta`, `bg-noche`,
`font-numeros`), never raw hex outside that block.

- **Colour.** White page and one blue. Brand blue `#004D91` for buttons, the selected row and
  links; near-black `#10161C` for text; three grays (`#3B4754` body, `#6B7480` muted, `#E5E8EC`
  rules) and a `#F6F8FA` tint for the one light band. `#0E1317` is the only dark band. No second
  accent colour: the colour on the page is the logo.
- **Logo.** `public/assets/marca/marca-128.png` is the app icon
  (`pinolrent-app/src/assets/icon.png`), copied and downscaled. Use it as given, never redraw or
  recolour it, and keep it squircle-cropped via `rounded` so the corners match the app. Header
  38px, footer 30px.
- **Type.** `Barlow` 600 for headings and 400/500 for body; `Barlow Semi Condensed` 500/600 only
  for numbers and prices, where the app uses it. Headings `line-height` 1.06–1.15 and
  `letter-spacing` -0.02em; body line length under ~65 characters. Money always uses
  `tabular-nums`.
- **Layout.** Max width 1120px, left aligned. Below 940px the hero stacks into one 32rem column
  centred on the page. 6.5rem between sections (4rem on mobile). Sections are separated by a
  hairline or a full-bleed band, never by a stack of rounded cards. Radius only on inputs,
  buttons and the calculator card (10–14px). No rotated stickers, no dashed dividers, no numbered
  markers unless the content is a sequence.
- **Chrome.** The header is sticky at 90% white with a hairline; `Header.astro` adds
  `barra--pegada` past 4px of scroll for the soft shadow. Every `[id]` carries `scroll-margin-top`.
  The dark download section and the footer are one continuous band split by a 1px `#2a333c` rule.
- **Contrast floor.** Body text stays at or above 5.5:1; nothing is below AA, including the 13px
  fine print. Check any new colour pair before shipping it.

Tailwind notes: use `@layer components` in `global.css` for anything repeated more than twice
(`.lienzo`, `.boton`, `.enlace`, `.salto`). Reach for utilities inside components; keep the
arbitrary values (`text-[clamp(...)]`, `has-[input:checked]:`) close to the markup they style so
the design stays readable in the file. Tailwind inserts the spaces `clamp()`/`min()` need, but
write them the CSS way (`min(100% - 3rem, 1120px)`) to keep the source searchable.

Copy rules: sentence case, no ALL-CAPS labels, no eyebrow kickers above headings, no "A · B · C"
meta strings, no arrow characters glued to links, no exclamation marks, no promises the product
does not keep. An honest limit ("only Android", "a person reviews the payment") belongs on the
page; it is not something to hide in a footnote.

## Verification

There is no test suite. Before calling a change done:

1. `npm run check` and `npm run build` pass.
2. Open `npm run dev` at 1440px, 768px and 390px wide with no horizontal scrollbar.
3. The calculator computes `días × precio` (inclusive: the delivery and return days both count),
   adds 7% and prints `US$` with a comma decimal.
4. `Desde` cannot be before today; `Hasta` cannot be before `Desde`; the error text shows in the
   card and the field gets `aria-invalid`, not an `alert`.
5. Tab through the page: focus rings visible on every link, radio and date input, including the
   whole radio row.
6. With reduced motion on, nothing animates and the content is fully visible.
7. The page still contains the same copy as before the change: a text-only diff of `dist/index.html`
   against the previous build is a cheap way to catch a lost paragraph.
8. Every claim on the page still matches the table above.

## Commit and PR conventions

Same as the app repository.

- Prefix: `feat:`, `fix:`, `docs:`, `build:`, `ci:`, `test:`, `style:`, `chore:`
- One area per commit; docs and tooling in their own commit.
- Commit messages and PR text in English; user-facing copy in Spanish.
- No `Co-authored-by` trailer. Do not push directly to `main`; work on a branch.
- Never commit `node_modules/`, `dist/`, `.astro/` or secrets.

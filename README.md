# pinolrent-landing

Landing page de **PinolRent**, la app de alquiler de carros entre particulares
(`../pinolrent-app`, API en `../pinolrent-api`). Explica cómo funciona la reserva
en dos pasos, quién revisa el pago y de dónde se baja la app (APK de Android
e `.ipa` de iPhone).

Hecha con **Astro 5 + Tailwind 4**, salida estática: el build deja HTML plano en
`dist/`, sin servidor ni base de datos.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/
npm run preview   # sirve dist/
npm run check     # astro check
```

## Estructura

```
src/
  pages/index.astro      la página completa
  components/            una sección por archivo (Portada, Pasos, Limites, ...)
  lib/precios.ts         cuenta del tablero: días inclusivos, 7% de servicio, formato US$
  data/descarga.ts       version, enlaces y tamanos del ultimo Release (generado)
  data/coches.ts         los tres carros de ejemplo
  styles/global.css      tokens (@theme), base y componentes reutilizables
public/assets/           foto, favicon y logotipo
```

`AGENTS.md` explica de dónde sale cada dato y cómo se verifica un cambio.

## Qué es real y qué es de mentira

Real, copiado de la app: el flujo de reserva (`pendiente → aceptada →
confirmada`), el 7% de cargo al comprador y de deducción al dueño, los días
inclusivos, el tope de 30 días, el formato `US$1.234,56` y las plataformas: APK
de Android e `.ipa` de iPhone sin firmar (se firma con Sideloadly, no está en el
App Store).

De mentira: los tres carros y sus precios son de ejemplo.

La versión, los enlaces y los tamaños del bloque de descarga no se escriben a
mano: `scripts/sync-release.mjs` los copia del último Release de
`pinolrent/pinolrent-app` a `src/data/descarga.ts`, y corre solo antes de cada
build (`npm run sync:descarga` para hacerlo a mano).

El logotipo sale del icono de la app (`pinolrent-app/src/assets/icon.png`): no se
redibuja, se copia y se recorta con `rounded` igual que el icono.

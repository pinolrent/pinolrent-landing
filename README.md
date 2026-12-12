# pinolrent-landing

Landing page de **PinolRent**, la app de alquiler de carros entre particulares
(`../pinolrent-app`, API en `../pinolrent-api`). Explica cómo funciona la reserva
en dos pasos, quién revisa el pago y de dónde se baja el APK de Android.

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
  data/coches.ts         los tres carros de ejemplo
  styles/global.css      tokens (@theme), base y componentes reutilizables
public/assets/           foto, favicon y logotipo
```

`AGENTS.md` explica de dónde sale cada dato y cómo se verifica un cambio.

## Qué es real y qué es de mentira

Real, copiado de la app: el flujo de reserva (`pendiente → aceptada →
confirmada`), el 7% de cargo al comprador y de deducción al dueño, los días
inclusivos, el tope de 30 días, el formato `US$1.234,56`, la versión `1.1.2` y
que solo hay Android.

De mentira: los tres carros y sus precios son de ejemplo, y el botón de descarga
todavía no apunta a ningún archivo. Falta conectar el `href` al build real de
GitHub Releases y revisar la versión contra `pinolrent-app/app.json`.

El logotipo sale del icono de la app (`pinolrent-app/src/assets/icon.png`): no se
redibuja, se copia y se recorta con `rounded` igual que el icono.

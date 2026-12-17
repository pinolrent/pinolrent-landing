#!/usr/bin/env node
// Lee el ultimo Release del repo de la app y reescribe src/data/descarga.ts.
//
// Corre solo antes de `npm run build` (script "prebuild"), asi que la pagina
// nunca muestra una version ni unos enlaces que el Release no tenga. Sin red,
// con la API rate-limited o con un Release sin apk, deja el archivo como esta
// y avisa: un build de la landing no se cae por GitHub.
//
//   npm run sync:descarga
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = 'pinolrent/pinolrent-app'
const FILE = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'src',
  'data',
  'descarga.ts'
)

const headers = { Accept: 'application/vnd.github+json' }
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
}

function mb(bytes) {
  return Math.round(bytes / 1048576)
}

function keep(reason) {
  console.warn(`[descarga] ${reason}: dejo src/data/descarga.ts como esta.`)
  process.exit(0)
}

let release
try {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers,
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) keep(`GitHub contesto ${res.status}`)
  release = await res.json()
} catch (err) {
  keep(`no pude leer el Release (${err.message})`)
}

const tag = String(release.tag_name ?? '')
if (!/^v\d+\.\d+\.\d+$/.test(tag)) keep(`tag inesperado "${tag}"`)

const asset = (ext) =>
  (release.assets ?? []).find((a) => a.name === `pinolrent-${tag.slice(1)}.${ext}`)

const apk = asset('apk')
if (!apk) keep(`el Release ${tag} no trae el apk`)
const ipa = asset('ipa')

const datos = {
  version: tag.slice(1),
  release: release.html_url,
  apk: { url: apk.browser_download_url, mb: mb(apk.size) },
  ipa: ipa ? { url: ipa.browser_download_url, mb: mb(ipa.size) } : null,
}

const body = `// Generado por scripts/sync-release.mjs: no lo edites a mano.
// Copia el ultimo Release de ${REPO} (version, apk, ipa).
export type Descarga = {
  /** Version publicada, sin la v del tag. */
  version: string;
  /** Release del que salen los enlaces. */
  release: string;
  apk: { url: string; mb: number };
  /** null mientras el Release no traiga el ipa. */
  ipa: { url: string; mb: number } | null;
};

export const descarga: Descarga = ${JSON.stringify(datos, null, 2)};
`

const previous = readFileSync(FILE, 'utf8')
if (previous === body) {
  console.log(`[descarga] ${tag} ya estaba sincronizado.`)
} else {
  writeFileSync(FILE, body)
  console.log(
    `[descarga] ${tag}: apk ${datos.apk.mb} MB${datos.ipa ? `, ipa ${datos.ipa.mb} MB` : ', sin ipa'}`
  )
}

/**
 * La cuenta del tablero, la misma que hace la app:
 * días inclusivos (mismo día = 1 día) y 7% de cargo por servicio.
 * Fuente: pinolrent-app/src/utils/reservations.ts
 */
export const CARGO_SERVICIO = 7
export const MAX_DIAS = 30

export interface RangoError {
  campo: 'desde' | 'hasta'
  mensaje: string
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function isoHoy(): string {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function sumarDias(iso: string, dias: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  const fecha = new Date(y, m - 1, d + dias)
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}`
}

export function diasEntre(inicio: string, fin: string): number {
  const a = inicio.split('-').map(Number)
  const b = fin.split('-').map(Number)
  const uno = Date.UTC(a[0], a[1] - 1, a[2])
  const dos = Date.UTC(b[0], b[1] - 1, b[2])
  return Math.round((dos - uno) / 86400000)
}

/** Mismo formato que formatUSD() de la app: punto de miles, coma decimal,
 *  y centavos solo cuando existen. */
export function formatoUSD(centavos: number): string {
  const absoluto = Math.round(Math.abs(centavos))
  const entero = String(Math.floor(absoluto / 100)).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    '.'
  )
  const resto = absoluto % 100
  const decimales = resto === 0 ? '' : `,${String(resto).padStart(2, '0')}`
  return `${centavos < 0 ? '-' : ''}US$${entero}${decimales}`
}

export function revisarRango(
  inicio: string,
  fin: string,
  hoy: string
): RangoError | null {
  if (!inicio || !fin) {
    return {
      campo: inicio ? 'hasta' : 'desde',
      mensaje: 'Elige el día de entrega y el de devolución.',
    }
  }
  if (inicio < hoy) {
    return {
      campo: 'desde',
      mensaje: 'La fecha de inicio no puede ser anterior a hoy.',
    }
  }
  if (fin < inicio) {
    return {
      campo: 'hasta',
      mensaje: 'La fecha de fin tiene que ser posterior a la de inicio.',
    }
  }
  if (diasEntre(inicio, fin) > MAX_DIAS - 1) {
    return { campo: 'hasta', mensaje: 'La reserva no puede superar los 30 días.' }
  }
  return null
}

export function cuenta(precioDia: number, dias: number) {
  const base = precioDia * dias
  const servicio = Math.round((base * CARGO_SERVICIO) / 100)
  return { base, servicio, total: base + servicio }
}

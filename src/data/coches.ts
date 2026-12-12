/**
 * Carros del tablero. Son de ejemplo, como el resto de la demostración:
 * el precio va en centavos, igual que `price_per_day` en la API.
 */
export interface Coche {
  id: string
  nombre: string
  precioDia: number
}

export const coches: Coche[] = [
  { id: 'corolla', nombre: 'Toyota Corolla 2016', precioDia: 4500 },
  { id: 'picanto', nombre: 'Kia Picanto 2019', precioDia: 2900 },
  { id: 'hilux', nombre: 'Toyota Hilux 2015', precioDia: 7000 },
]

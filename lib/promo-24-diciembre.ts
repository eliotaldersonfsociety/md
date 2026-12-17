// Promocion de Navidad 2026: el peluche de 1 metro a 80.000 COP.
//
// Regla del dueno (17 dic 2026): la promo corre SOLO hasta el 24 de diciembre y
// el 25 el precio tiene que volver solo a 115.000, sin que nadie se acuerde de
// cambiarlo. Por eso la fecha de fin vive aqui, en el codigo, y no en un texto.
//
// Como se apaga: `promoActive()` compara la hora del servidor con PROMO_ENDS_AT.
// La pagina /regalos-24-diciembre se renderiza en cada visita (dynamic =
// "force-dynamic"), asi que en la primera visita despues de la medianoche del 25
// el precio vuelve a 115.000 y el aviso de promo desaparece. No hay ningun valor
// de oferta escrito a mano en la pagina.
//
// Zona horaria: la fecha esta en hora de Colombia (-05), que es donde esta la
// fabrica. En Venezuela (-04) el cambio ocurre a la 1:00 a.m. del 25.

import { seedUsd } from "@/lib/money"

export const PROMO_ONE_METER_COP = 80000

/** Fin de la promo: 25 de diciembre de 2026, 00:00 hora de Colombia. */
export const PROMO_ENDS_AT_ISO = "2026-12-25T00:00:00-05:00"

export const PROMO_ENDS_AT = new Date(PROMO_ENDS_AT_ISO)

/** Como se lee el ultimo dia de la promo en la pagina. El 24 es el ultimo dia completo. */
export const PROMO_END_LABEL = "24 de diciembre"

/** Precio normal del metro, para volver a el cuando la promo se apague. */
export const ONE_METER_REGULAR_COP = 115000

/** true mientras la promo siga vigente. */
export function promoActive(now: Date = new Date()): boolean {
  return now.getTime() < PROMO_ENDS_AT.getTime()
}

/** Precio del peluche de 1 metro que hay que mostrar en este momento. */
export function oneMeterPriceCop(now: Date = new Date()): number {
  return promoActive(now) ? PROMO_ONE_METER_COP : ONE_METER_REGULAR_COP
}

/**
 * Precio de venta de una variante segun la promo.
 * Solo cambia la talla de 1 metro; cualquier otra etiqueta devuelve su precio.
 * Se usa en las tarjetas y en las fichas, para que la promo se apague sola en
 * todo el catalogo con la misma fecha de corte.
 */
export function promoPriceForVariant(label: string | undefined, cop: number, now: Date = new Date()): number {
  const l = String(label || "")
  const esMetro = /#4/.test(l) || /100\s*cm/i.test(l) || /1\s*metro/i.test(l)
  if (!esMetro) return cop
  // Solo el peluche suelto de 1 metro (lista 115.000). Los arreglos de floristeria
  // tambien llevan talla "1 metro" pero cuestan 125.000 con globo, papel y mono
  // incluidos: no entran en la promo.
  if (cop !== ONE_METER_REGULAR_COP) return cop
  return oneMeterPriceCop(now)
}

/**
 * Dolar del peluche de 1 metro en promo. Se calcula con la misma equivalencia de
 * siembra que usa el resto de la tienda (50.000 = 12), la misma que pinta la
 * pagina /regalos-24-diciembre: 80.000 -> 19. Si no hay promo, o la variante no
 * es el peluche de 1 metro, devuelve el dolar guardado tal cual.
 */
export function promoUsdForVariant(
  label: string | undefined,
  cop: number,
  usd: number | undefined,
  now: Date = new Date(),
): number | undefined {
  const l = String(label || "")
  const esMetro = /#4/.test(l) || /100\s*cm/i.test(l) || /1\s*metro/i.test(l)
  if (!esMetro || cop !== ONE_METER_REGULAR_COP) return usd
  if (!promoActive(now)) return usd
  return seedUsd(PROMO_ONE_METER_COP)
}

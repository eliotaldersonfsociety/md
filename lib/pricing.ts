/**
 * Precios de venta definidos por el dueño, como dos listas explícitas y no como
 * una conversión. Este archivo NO está conectado a ninguna pantalla todavía:
 * el checkout cobra en pesos y su envío tiene reglas en pesos, así que
 * conectarlo exige definir antes el envío en dólares.
 */

export type Currency = "COP" | "USD"

export interface Money {
  amount: number
  currency: Currency
}

interface OwnerPrice {
  cop: number
  usd: number
}

/** Clave: nombre del producto normalizado + tamaño. */
const OWN_PRICES: Record<string, OwnerPrice> = {
  "peluche mimi gata|40": { cop: 45000, usd: 12 },
  "peluche mimi gata|60": { cop: 65000, usd: 18 },
  "peluche mimi gata|1 metro": { cop: 115000, usd: 28 },
  "peluche milo gato|40": { cop: 45000, usd: 12 },
  "peluche milo gato|60": { cop: 65000, usd: 18 },
  "peluche milo gato|1 metro": { cop: 115000, usd: 28 },
  "peluche bubu mono|40": { cop: 45000, usd: 12 },
  "peluche bubu mono|60": { cop: 65000, usd: 18 },
  "peluche bubu mono|1 metro": { cop: 115000, usd: 28 },
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
}

/** Saca el tamaño de una etiqueta tipo "#2 - 40cm", "60 cm" o "1 metro". */
export function sizeKeyFromLabel(label: string): string | null {
  const clean = normalize(label)
  if (clean.includes("1 metro") || clean.includes("100 cm") || clean.includes("100cm")) return "1 metro"
  const match = clean.match(/(\d{2})\s*cm/)
  if (match) return match[1]
  return null
}

/**
 * Precio de venta del dueño para un producto y tamaño, en la moneda del
 * visitante. Devuelve null cuando el producto no está en la lista, para que
 * quien llame decida qué hacer en vez de inventar un número.
 */
export function ownerPrice(productName: string, sizeLabel: string, currency: Currency): Money | null {
  const size = sizeKeyFromLabel(sizeLabel)
  if (!size) return null
  const entry = OWN_PRICES[`${normalize(productName)}|${size}`]
  if (!entry) return null
  return currency === "USD" ? { amount: entry.usd, currency: "USD" } : { amount: entry.cop, currency: "COP" }
}

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat(money.currency === "USD" ? "en-US" : "es-CO", {
    style: "currency",
    currency: money.currency,
    maximumFractionDigits: 0,
  }).format(money.amount)
}

const WHATSAPP_NUMBER = "573112814787"

/**
 * Consulta por WhatsApp del tamano de 1 metro, solo para productos con precio
 * confirmado por el dueño. No es una opcion de carrito ni promete stock.
 */
export function oneMeterInquiry(productName: string, isColombia: boolean): { label: string; href: string } | null {
  const money = ownerPrice(productName, "1 metro", isColombia ? "COP" : "USD")
  if (!money) return null
  const label = money.currency === "USD" ? `USD ${money.amount}` : `${formatMoney(money)} COP`
  const text = `Hola, quiero pedir el ${productName} de 1 metro. Precio: ${label}`
  return { label, href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` }
}

/** Productos cuya publicación de Mercado Libre abre otro producto (ver lib/mercadolibre.ts). */
export function hasWrongMercadoLibreListing(productName: string): boolean {
  return normalize(productName) === "peluche mimi gata"
}

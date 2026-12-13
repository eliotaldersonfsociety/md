// Moneda de la tienda: un solo lugar para la regla.
// Regla del dueno (13 dic 2026): dos precios fijos por producto, uno en pesos y
// uno en dolares guardado como un valor mas del producto. El dolar NO se calcula
// con la tasa del dia. La equivalencia de siembra es la que la tienda ya usaba en
// el checkout: 50.000 pesos = 12 dolares.

export type Currency = "COP" | "USD"

/** Equivalencia fija de siembra: 50.000 COP = 12 USD. */
export const USD_PER_COP = 12 / 50000

// Dos precios que el dueno subio a mano (13 dic 2026): la regla es que nada
// quede por debajo de lo que la tienda ya cobraba.
const USD_FLOOR: Record<number, number> = { 10000: 3, 18000: 5 }

/** Dolar de siembra para un precio en pesos, redondeado a dolar entero. */
export function seedUsd(cop: number): number {
  return Math.max(Math.round(cop * USD_PER_COP), USD_FLOOR[cop] ?? 0)
}

/**
 * Dolar de un producto o variante. Manda el valor guardado; si no hay, o si el
 * precio en pesos de esta pantalla no es el de la base (copia vieja), se usa la
 * equivalencia de siembra para que el par pesos/dolares de la pantalla cuadre.
 */
export function usdOf(cop: number, storedUsd?: number | null, storedCop?: number | null): number {
  // El dolar guardado manda SIEMPRE. Si el peso cambio y el dolar guardado no,
  // no se recalcula en silencio: se deja el guardado y se avisa por consola.
  // Recalcular solo movia precios sin que nadie lo pidiera (13 dic 2026).
  if (typeof storedUsd === "number" && storedUsd > 0) {
    const sameCop = storedCop == null || Number(storedCop) === Number(cop)
    if (!sameCop) {
      console.warn(`[precios] el peso cambio (${storedCop} -> ${cop}) y el dolar guardado (${storedUsd}) se mantiene. Revisar a mano.`)
    }
    return storedUsd
  }
  return seedUsd(cop)
}

/** Monto en la moneda del visitante. */
export function amountIn(currency: Currency, cop: number, storedUsd?: number | null, storedCop?: number | null): number {
  return currency === "USD" ? usdOf(cop, storedUsd, storedCop) : cop
}

export function formatAmount(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "es-CO", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Precio listo para pintar, en la moneda del visitante. */
export function priceTag(currency: Currency, cop: number, storedUsd?: number | null): string {
  return formatAmount(amountIn(currency, cop, storedUsd), currency)
}

// Costo de despacho. Unico lugar del codigo: cambiar aqui cambia toda la tienda.
// No hay envio gratis: el cliente paga el despacho siempre.
export const SHIPPING: Record<Currency, number> = { COP: 12000, USD: 3 }

export function shippingFor(currency: Currency): number {
  return SHIPPING[currency]
}

/** Pais del CDN -> moneda. Colombia en pesos; el resto, incluida Venezuela, en dolares. */
export function currencyForCountry(country?: string | null): Currency {
  if (!country) return "COP"
  return country.toUpperCase() === "CO" ? "COP" : "USD"
}

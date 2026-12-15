// Configuracion del catalogo que el dueno cambia en un solo sitio.
//
// TALLA 4 (1 metro): todos los peluches la tienen que ofrecer. El precio vive
// aqui y no escrito producto por producto, para que cuando el dueno confirme el
// numero se cambie una vez y quede igual en todo el catalogo.
//
// El dueno dejo el metro en 115.000 al detal (13 dic 2026) y 85.000 al por mayor.
// Queda 5.000 por debajo del de 60 cm (120.000): se le advirtio y lo decidio asi.

export const SIZE_ONE_METER = {
  label: "#4 - 100cm",
  /** Precio al detal en pesos de la talla 4. Confirmado por el dueno: 13 dic 2026. */
  priceCop: 115000,
  /** Precio al por mayor en pesos de la talla 4. */
  wholesalePriceCop: 85000,
  /** Stock que se le pone a la talla 4 cuando hay que crearla. */
  stock: 5,
} as const

/** Marca de la talla 4 dentro de una etiqueta de variante. */
export function isOneMeterLabel(label: string): boolean {
  return /#4/.test(label) || /100\s*cm/i.test(label) || /1\s*metro/i.test(label)
}

// ESCALERA DE TALLAS (13 dic 2026, decision del dueno por audio): 40 cm 45.000,
// 60 cm 65.000, 1 metro 115.000 al detal. Los precios al por mayor no se movieron.
// El dolar de cada talla esta FIJO a proposito, no se calcula desde el peso.
// Razon: el dueno fijo los dolares por audio el 12 dic 2026 (5:11 y 5:23 a.m.):
// "el de un metro ponle 30 dolares... el de 60 cm ponle 18 dolares y el de 40 cm
// 12 dolares". No hay mensaje posterior que los cambie. Atarlos al peso hacia que
// se movieran solos cada vez que se movia el peso. No volver a atar el dolar al peso.
export const SIZE_LADDER = {
  s40: { label: "#2 - 40cm", priceCop: 45000, usd: 12, wholesalePriceCop: 35000 },
  s60: { label: "#3 - 60cm", priceCop: 65000, usd: 18, wholesalePriceCop: 55000 },
  oneMeter: {
    label: SIZE_ONE_METER.label,
    priceCop: SIZE_ONE_METER.priceCop,
    usd: 30,
    wholesalePriceCop: SIZE_ONE_METER.wholesalePriceCop,
  },
} as const

/** Dolar fijo de una talla de la escalera, o null si la etiqueta no es de la escalera. */
export function ladderUsdFor(label: string): number | null {
  const l = String(label || "").trim()
  if (l === SIZE_LADDER.s40.label) return SIZE_LADDER.s40.usd
  if (l === SIZE_LADDER.s60.label) return SIZE_LADDER.s60.usd
  if (l === SIZE_LADDER.oneMeter.label || /#4/.test(l)) return SIZE_LADDER.oneMeter.usd
  return null
}

// Precio de la tarjeta cuando el dueno lo fija a mano y no coincide con ninguna
// talla. 13 dic 2026: el hoodie mostraba 45.000, por debajo de sus propias tallas
// (adulto 90.000, nino 60.000). Se sube la tarjeta a 90.000. Las tallas no se tocan.
export const PRODUCT_CARD_PRICE: Record<number, { priceCop: number; usd: number }> = {
  701: { priceCop: 90000, usd: 22 },
}

// Regla del catalogo (13 dic 2026): lo que no tiene foto o no tiene ningun
// precio mayor que cero NO se muestra en la tienda. En la base hay filas con
// nombre generico, sin imagen y a cero pesos; una tarjeta asi en una tienda en
// vivo es una venta perdida y un enlace que no lleva a ninguna parte. La regla
// vive aqui, no en esas filas, para que si vuelve a pasar no se vea nunca.
export function productoVisible(p: any): boolean {
  if (!p) return false
  if (!String(p.image || "").trim()) return false
  const precios = [
    p.price,
    ...(p.variants || []).map((v: any) => v?.price),
    ...(p.adult_variants || []).map((v: any) => v?.price),
    ...(p.child_variants || []).map((v: any) => v?.price),
  ]
  return precios.some((n) => Number(n) > 0)
}

import { allProducts } from "@/lib/products-data"

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
}

/**
 * Enlace de Mercado Libre del producto, tomado de la misma ficha que usan las
 * tarjetas de la tienda. Si el producto no tiene publicación cargada, devuelve
 * undefined para que la landing no muestre un enlace roto.
 */
export function getMercadoLibreUrl(productName: string): string | undefined {
  const target = normalize(productName)
  if (!target) return undefined
  const match = allProducts.find((product) => normalize(product.name) === target)
  const url = match?.mercadolibre_url?.trim()
  return url ? url : undefined
}

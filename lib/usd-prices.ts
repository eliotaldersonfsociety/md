import { getUsdPriceBook } from "@/db/actions"
import { usdOf } from "@/lib/money"

type LooseProduct = {
  id: number
  price: number
  priceUsd?: number
  wholesalePrice?: number
  wholesalePriceUsd?: number
  variants?: any[]
}

/**
 * Las paginas de categoria todavia llevan su propia copia de los precios en
 * pesos. Esta funcion les pega el precio en dolares guardado en la base (por
 * producto y por etiqueta de variante) y, donde la copia no coincide con la
 * base, la equivalencia fija, para que el par pesos/dolares de la pantalla
 * siempre cuadre.
 */
export async function withUsdPrices<T extends LooseProduct>(products: T[]): Promise<T[]> {
  let book: Awaited<ReturnType<typeof getUsdPriceBook>> = {}
  try {
    book = await getUsdPriceBook()
  } catch {
    book = {}
  }

  return products.map((product) => {
    const entry = book[String(product.id)]
    const variants = (product.variants || []).map((variant: any) => {
      const variantEntry = entry?.variants?.[String(variant.label).trim()]
      const wholesaleCop = variant.wholesalePrice ?? variant.wholesale_price
      return {
        ...variant,
        priceUsd: usdOf(variant.price, variantEntry?.priceUsd, variantEntry?.price),
        wholesalePriceUsd:
          typeof wholesaleCop === "number"
            ? usdOf(wholesaleCop, variantEntry?.wholesalePriceUsd, variantEntry?.wholesalePrice)
            : undefined,
      }
    })

    return {
      ...product,
      priceUsd: usdOf(product.price, entry?.priceUsd, entry?.price),
      wholesalePriceUsd:
        typeof product.wholesalePrice === "number"
          ? usdOf(product.wholesalePrice, entry?.wholesalePriceUsd, entry?.wholesalePrice)
          : undefined,
      variants,
    } as T
  })
}

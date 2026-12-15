import { getUsdPriceBook } from "@/db/actions"
import { usdOf } from "@/lib/money"
import { PRODUCT_CARD_PRICE, SIZE_LADDER, ladderUsdFor } from "@/lib/catalog-config"

type LooseProduct = {
  id: number
  name?: string
  category?: string
  price: number
  priceUsd?: number
  wholesalePrice?: number
  wholesalePriceUsd?: number
  variants?: any[]
}

/**
 * Las paginas de categoria todavia llevan su propia copia de los precios en
 * pesos. Esta funcion les pega el precio en dolares de la escalera que fijo el
 * dueno (lib/catalog-config.ts) y, donde no hay escalera, el precio guardado en
 * la base o la equivalencia fija.
 *
 * El dolar NO se calcula desde el peso: el 15 dic 2026 la tarjeta de /peluches
 * decia $14 mientras la ficha del mismo peluche decia $12, porque la tarjeta se
 * caia a la equivalencia de siembra. Manda la escalera, igual que en la ficha.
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
    const isPeluche =
      String(product.category || "").toLowerCase() === "peluches" || /^Peluche\b/.test(String(product.name || ""))
    const card = PRODUCT_CARD_PRICE[Number(product.id)]
    const ladderCardUsd =
      isPeluche && Number(product.price) === SIZE_LADDER.s40.priceCop ? SIZE_LADDER.s40.usd : null
    const cardUsd = card ? card.usd : (ladderCardUsd ?? usdOf(product.price, entry?.priceUsd, entry?.price))

    const variants = (product.variants || []).map((variant: any) => {
      const variantEntry = entry?.variants?.[String(variant.label).trim()]
      const wholesaleCop = variant.wholesalePrice ?? variant.wholesale_price
      const ladderUsd = ladderUsdFor(variant.label)
      return {
        ...variant,
        priceUsd: ladderUsd ?? usdOf(variant.price, variantEntry?.priceUsd, variantEntry?.price),
        wholesalePriceUsd:
          typeof wholesaleCop === "number"
            ? usdOf(wholesaleCop, variantEntry?.wholesalePriceUsd, variantEntry?.wholesalePrice)
            : undefined,
      }
    })

    return {
      ...product,
      priceUsd: cardUsd,
      wholesalePriceUsd:
        typeof product.wholesalePrice === "number"
          ? usdOf(product.wholesalePrice, entry?.wholesalePriceUsd, entry?.wholesalePrice)
          : undefined,
      variants,
    } as T
  })
}

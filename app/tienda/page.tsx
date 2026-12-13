import type { Metadata } from "next"
import { getProductsWithVariantsFromDB } from "@/db/actions"
import { productoVisible } from "@/lib/catalog-config"
import { allProducts } from "@/lib/products-data"
import TiendaClient from "./tienda-client"

export const metadata: Metadata = {
  title: { absolute: "Tienda de Peluches y Regalos" },
  description: "Todo el catálogo en un solo lugar: peluches gigantes, cojines, cervicales, llaveros y latas, con precio y envío a Venezuela y Colombia.",
  canonical: "/tienda",
}

function toDbProductsShape(products: typeof allProducts) {
  return products.map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    wholesale_price: p.wholesalePrice ?? p.price,
    original_price: p.originalPrice,
    image: p.image,
    category: p.category,
    is_new: !!p.badge,
    is_sale: false,
    stock: p.stock ?? 0,
    badge: p.badge,
    badge_color: p.badgeColor,
    rating: p.rating,
    reviews: p.reviews,
    min_wholesale: 3,
    variants: (p.variants || []).map((v: any) => ({
      id: String(v.id),
      label: v.label,
      price: v.price,
      wholesale_price: v.wholesalePrice,
      stock: v.stock ?? 0,
    })),
    adult_variants: (p.adultVariants || []).map((v: any) => ({
      id: String(v.id),
      label: v.label,
      price: v.price,
      wholesale_price: v.wholesalePrice,
      stock: v.stock ?? 0,
    })),
    child_variants: (p.childVariants || []).map((v: any) => ({
      id: String(v.id),
      label: v.label,
      price: v.price,
      wholesale_price: v.wholesalePrice,
      stock: v.stock ?? 0,
    })),
    adult_images: p.adultImages,
    child_images: p.childImages,
  }))
}

export default async function TiendaPage() {
  let dbProducts: any[] = []

  try {
    dbProducts = await getProductsWithVariantsFromDB()
  } catch {
    dbProducts = []
  }

  const hasCategories = Array.isArray(dbProducts) && dbProducts.some((p) => p.category)

  if (!dbProducts || dbProducts.length === 0 || !hasCategories) {
    dbProducts = toDbProductsShape(allProducts)
  }

  // La regla del catalogo se aplica tambien a la copia fija: sin foto o sin
  // precio, no se muestra.
  dbProducts = dbProducts.filter(productoVisible)

  return <TiendaClient initialProducts={dbProducts} />
}

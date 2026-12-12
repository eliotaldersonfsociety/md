import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { getProductBySlug, getProductsWithVariantsFromDB, getVariantsByProductId } from "@/db/actions"
import { allProducts, type Product } from "@/lib/products-data"
import ProductPageClient from "@/components/product-page-client"
import { getMercadoLibreUrl } from "@/lib/mercadolibre"

function buildProductSlug(name: string): string {
  if (!name) return ""
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

const productByCategoryAndSlug = new Map<string, Map<string, Product>>()

for (const product of allProducts) {
  const category = product.category?.toLowerCase() || ""
  const name = typeof product.name === "string" ? product.name : ""

  if (!category || !name) continue

  const slug = buildProductSlug(name)

  if (!productByCategoryAndSlug.has(category)) {
    productByCategoryAndSlug.set(category, new Map())
  }
  productByCategoryAndSlug.get(category)!.set(slug, product)
}

// El inventario viene de la base de datos; la página se regenera cada 60 s para reflejar cambios del administrador.
export const revalidate = 60

export async function generateStaticParams() {
  const params: { category: string; slug: string }[] = []

  for (const [category, products] of productByCategoryAndSlug) {
    for (const [slug, product] of products) {
      params.push({ category, slug })
    }
  }

  return params
}

// Alias de slugs: la base de datos tiene algunos nombres con la "ñ" perdida ("aos" en vez de "anos").
function resolveStaticProduct(category: string, slug: string): { product?: Product; canonicalSlug: string } {
  const map = productByCategoryAndSlug.get(category)
  const direct = map?.get(slug)
  if (direct) return { product: direct, canonicalSlug: slug }
  const alias = slug.replace(/-aos(?=-|$)/g, "-anos")
  const viaAlias = alias !== slug ? map?.get(alias) : undefined
  return { product: viaAlias, canonicalSlug: viaAlias ? alias : slug }
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { category, slug } = await params
  const normalizedCategory = category.toLowerCase()
  const { product: staticProduct, canonicalSlug } = resolveStaticProduct(normalizedCategory, slug)
  let product: { name: string; description?: string | null; price: number; image: string; variants?: { price: number }[] } | null | undefined = null
  try {
    product = (await getProductBySlug(normalizedCategory, canonicalSlug)) as any
  } catch {
    product = null
  }
  if (!product && staticProduct) product = staticProduct as any

  if (!product) {
    return {
      title: "Producto no encontrado",
      robots: { index: false, follow: false },
    }
  }

  const categoryName = normalizedCategory.charAt(0).toUpperCase() + normalizedCategory.slice(1)
  const price = product.variants?.[0]?.price || product.price
  const rawTitle = `${product.name} | ${categoryName}`
  const withBrand = `${rawTitle} | Fábrica de Peluches`
  const title = withBrand.length <= 60 ? withBrand : rawTitle.length <= 60 ? rawTitle : product.name.slice(0, 57).trimEnd() + "..."
  const description = (
    product.description ||
    `${product.name} - ${categoryName} original de Fábrica de Peluches. Precio desde ${formatPriceCurrency(price, true)}. Envíos a Colombia y Venezuela.`
  ).slice(0, 160)
  const url = `https://www.fabricadepeluchesmundodisney.com/${normalizedCategory}/${canonicalSlug}`
  const image = product.image?.startsWith("http") ? product.image : `https://www.fabricadepeluchesmundodisney.com${product.image || ""}`

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description: `${product.name} - ${categoryName} original. Precio desde ${formatPriceCurrency(price, true)}.`,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: product.name }],
    },
  }
}

function formatPriceCurrency(price: number, isColombia: boolean): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: isColombia ? "COP" : "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export default async function ProductPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const categoryLower = category.toLowerCase()

  if (categoryLower === "undefined") {
    const found = allProducts.find(p => buildProductSlug(p.name) === slug)
    if (found?.category) {
      const targetCategory = found.category.toLowerCase()
      const targetSlug = buildProductSlug(found.name)
      const targetHref = `/${targetCategory}/${targetSlug}`
      redirect(targetHref)
    }
  }

  const { product, canonicalSlug } = resolveStaticProduct(categoryLower, slug)

  if (!product) {
    notFound()
  }
  if (canonicalSlug !== slug) {
    redirect(`/${categoryLower}/${canonicalSlug}`)
  }

  // Inventario real: si la base de datos tiene la talla (mismo id y misma etiqueta), manda su stock.
  // Si no la tiene o la consulta falla, se conserva el dato del catálogo.
  let productWithStock: any = product
  try {
    const dbVariants = await getVariantsByProductId(product.id)
    if (dbVariants.length > 0) {
      const stockByLabel = new Map<string, number>()
      for (const v of dbVariants) stockByLabel.set(String(v.label).trim(), Number(v.stock))
      const withDb = (list?: any[]) =>
        list?.map((v) => (stockByLabel.has(String(v.label).trim()) ? { ...v, stock: stockByLabel.get(String(v.label).trim()) } : v))
      productWithStock = {
        ...product,
        variants: withDb((product as any).variants),
        adultVariants: withDb((product as any).adultVariants),
        childVariants: withDb((product as any).childVariants),
      }
    }
  } catch {
    productWithStock = product
  }

  const relatedProducts = allProducts
    .filter((p) => p.category?.toLowerCase() === categoryLower && p.name !== product.name)
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      name: p.name,
      price: p.variants?.[0]?.price || p.price,
      image: p.image,
      category: p.category || categoryLower,
    }))

  return (
    <ProductPageClient
      product={productWithStock as any}
      relatedProducts={relatedProducts}
      productSlug={slug}
      mercadoLibreUrl={getMercadoLibreUrl((productWithStock as any).name)}
    />
  )
}

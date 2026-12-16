import { getProductsWithVariantsFromDB } from "@/db/actions"
import { buildProductSlug } from "@/lib/slugify"
import { SHIPPING } from "@/lib/money"

// Feed de productos para Google Merchant Center.
// Solo salen productos reales: con precio en pesos mayor que cero y con foto.
// El precio de la tarjeta es el de la talla base (40 cm en peluches), el mismo
// que muestra el catalogo: no se inventa ninguno.

export const dynamic = "force-static"
export const revalidate = 3600

const SITE = "https://www.fabricadepeluchesmundodisney.com"
const BRAND = "Fábrica de Peluches Mundo Disney"

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function cop(value: number): string {
  return `${Math.round(Number(value))} COP`
}

function descriptionFor(product: any): string {
  const labels = [
    ...(product.variants || []),
    ...(product.adult_variants || []),
    ...(product.child_variants || []),
  ]
    .map((v: any) => String(v?.label || "").trim())
    .filter(Boolean)

  const opciones = labels.length > 0 ? ` Opciones disponibles: ${Array.from(new Set(labels)).join(", ")}.` : ""
  const categoria = String(product.category || "").trim()
  const tipo = categoria ? `${categoria.charAt(0).toUpperCase()}${categoria.slice(1)}` : "Producto"

  return `${product.name}.${opciones} ${tipo} de ${BRAND}, con envío a Colombia y Venezuela. Precio en pesos colombianos.`
}

export async function GET() {
  const products = await getProductsWithVariantsFromDB()

  const items = products
    .filter((product: any) => Number(product.price) > 0 && String(product.image || "").trim())
    .map((product: any) => {
      const link = `${SITE}/${String(product.category || "").toLowerCase()}/${buildProductSlug(product.name)}`
      const image = String(product.image || "").startsWith("http")
        ? String(product.image)
        : `${SITE}${String(product.image).startsWith("/") ? "" : "/"}${product.image}`
      const availability = Number(product.stock) > 0 ? "in_stock" : "out_of_stock"

      return `    <item>
      <g:id>${esc(product.id)}</g:id>
      <g:title>${esc(product.name)}</g:title>
      <g:description>${esc(descriptionFor(product))}</g:description>
      <g:link>${esc(link)}</g:link>
      <g:image_link>${esc(image)}</g:image_link>
      <g:availability>${availability}</g:availability>
      <g:price>${cop(product.price)}</g:price>
      <g:brand>${esc(BRAND)}</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>false</g:identifier_exists>
      <g:shipping>
        <g:country>CO</g:country>
        <g:service>Estandar</g:service>
        <g:price>${cop(SHIPPING.COP)}</g:price>
      </g:shipping>
    </item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(BRAND)}</title>
    <link>${SITE}</link>
    <description>Peluches, cojines y regalos personalizados con envío a Colombia y Venezuela.</description>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  })
}

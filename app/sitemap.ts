import { MetadataRoute } from "next"
import { getProductsWithVariantsFromDB, getAllCategories } from "@/db/actions"
import { slugify } from "@/lib/slugify"
import { getAllPosts } from "@/lib/blog-data"
import { getAllCities } from "@/lib/cities-data"
import { allProducts } from "@/lib/products-data"
import { buildProductSlug } from "@/lib/slugify"
import { plushLandings } from "@/lib/plush-landings"
import { getLineLandings } from "@/lib/line-landings"

const BASE_URL = "https://www.fabricadepeluchesmundodisney.com"

const STATIC_ROUTES: MetadataRoute.Sitemap[0][] = [
  { url: BASE_URL, changeFrequency: "daily", priority: 1 },
  { url: `${BASE_URL}/peluches`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/peluches-gigantes`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/peluches-orejones`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${BASE_URL}/cojines`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/cojines-capibara`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/arreglos-peluches-barquisimeto`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/arreglos-peluches-san-cristobal`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/arreglos-peluches-rubio`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-a-domicilio-rubio`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/regalos-24-diciembre`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/peluches-al-mayor-rubio`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-personalizados`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/caja-de-regalo-con-peluche`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-para-baby-shower`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/cojines-personalizados`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-sin-relleno`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-a-venezuela`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/regalos-para-amigo-secreto`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-para-bebes`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-de-animales`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/peluches-para-floristerias`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${BASE_URL}/cervicales`, changeFrequency: "daily", priority: 0.8 },
  { url: `${BASE_URL}/llaveros`, changeFrequency: "daily", priority: 0.8 },
  { url: `${BASE_URL}/latas`, changeFrequency: "daily", priority: 0.8 },
  { url: `${BASE_URL}/ropa`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/floristeria`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/arreglos`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/arreglos-florales`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/ramos-florales`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/desayunos`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/sorpresas`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/ventas-al-mayor`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/regalos-y-arreglos`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${BASE_URL}/nosotros`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${BASE_URL}/empresas`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${BASE_URL}/contacto`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${BASE_URL}/tienda`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${BASE_URL}/cucuta`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/rubio`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/san-antonio-del-tachira`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${BASE_URL}/amor-y-amistad`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/aniversario`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/baby-shower`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/cumpleanos`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/dia-de-la-madre`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/dia-del-nino`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/navidad`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/san-valentin`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/envios`, changeFrequency: "monthly", priority: 0.5 },
  { url: `${BASE_URL}/ofertas`, changeFrequency: "daily", priority: 0.9 },
  { url: `${BASE_URL}/devoluciones`, changeFrequency: "monthly", priority: 0.4 },
  { url: `${BASE_URL}/terminos`, changeFrequency: "monthly", priority: 0.4 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemap: MetadataRoute.Sitemap = [...STATIC_ROUTES]
  const seen = new Set<string>(STATIC_ROUTES.map((r) => r.url))

  try {
    const [categories, products, posts, cities] = await Promise.all([
      getAllCategories(),
      getProductsWithVariantsFromDB(),
      getAllPosts(),
      getAllCities(),
    ])

    for (const category of categories) {
      if (category.slug === "ofertas") continue // /ofertas ya va en STATIC_ROUTES (pagina de ofertas)
      sitemap.push({
        url: `${BASE_URL}/${category.slug}`,
        changeFrequency: "daily",
        priority: 0.9,
      })
    }

    for (const city of cities) {
      sitemap.push({
        url: `${BASE_URL}/ciudad/${city.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      })
    }

    const seenProducts = new Set<string>()
    for (const product of products) {
      if (!product.category || !product.name) continue

      const categorySlug = product.category.toLowerCase()
      const productSlug = slugify(product.name)
      const url = `${BASE_URL}/${categorySlug}/${productSlug}`

      if (seenProducts.has(url)) continue
      seenProducts.add(url)

      sitemap.push({
        url,
        changeFrequency: "weekly",
        priority: 0.8,
      })
    }

    for (const post of posts) {
      sitemap.push({
        url: `${BASE_URL}/blog/${post.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
        // lastmod real: la fecha de publicacion del post, no la del build.
        lastModified: new Date(post.date),
      })
    }
  } catch (error) {
    console.error("Error generating sitemap:", error)
  }

  // Productos del catálogo estático (cubre los que no estén en la base de datos).
  for (const p of allProducts) {
    if (!p.category || !p.name) continue
    sitemap.push({
      url: `${BASE_URL}/${p.category.toLowerCase()}/${buildProductSlug(p.name)}`,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  }

  // 14 dic 2026: las landings /peluche/, /cojin/ y /cervical/ ahora redirigen
  // con 301 a la ficha canonica de cada producto, asi que dejan de listarse.
  // Sin duplicados. 14 dic 2026: se deja de estampar la fecha del build en
  // todas las paginas. Google usa lastmod como senal: si cada despliegue dice
  // "todo cambio hoy", la senal se vuelve ruido. Solo llevan lastmod los posts,
  // que tienen fecha propia; el resto se sirve sin lastmod.
  const out: MetadataRoute.Sitemap = []
  for (const entry of sitemap) {
    if (seen.has(entry.url) && !STATIC_ROUTES.includes(entry)) continue
    seen.add(entry.url)
    out.push(entry)
  }
  return out
}

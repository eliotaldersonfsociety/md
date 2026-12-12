import fs from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import PlushLandingPage from "@/components/plush-landing"
import { JsonLd, breadcrumbSchema, faqSchema, productSchema } from "@/components/json-ld"
import { getLineLanding, getLineLandings, type LineLanding } from "@/lib/line-landings"
import { getMercadoLibreUrl } from "@/lib/mercadolibre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

const CATEGORY_LABEL: Record<string, string> = {
  cojines: "Cojines",
  cervicales: "Cervicales",
}

const CATEGORY_ROUTE: Record<string, string> = {
  cojines: "cojin",
  cervicales: "cervical",
}

function publicFileExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath))
  } catch {
    return false
  }
}

export function lineStaticParams(category: "cojines" | "cervicales") {
  return getLineLandings(category).map((item) => ({ slug: item.slug }))
}

export function lineMetadata(category: "cojines" | "cervicales", item: LineLanding): Metadata {
  const url = `${SITE}/${CATEGORY_ROUTE[category]}/${item.slug}`
  const image = `${SITE}${item.heroImage}`

  return {
    title: { absolute: `${item.seo.title} | Fábrica de Peluches` },
    description: item.seo.description,
    keywords: item.keywords,
    authors: [{ name: "Fábrica de Peluches" }],
    creator: "Fábrica de Peluches",
    publisher: "Fábrica de Peluches",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
    },
    alternates: { canonical: `/${CATEGORY_ROUTE[category]}/${item.slug}` },
    openGraph: {
      type: "website",
      locale: "es_CO",
      alternateLocale: ["es_VE"],
      url,
      siteName: "Fábrica de Peluches",
      title: `${item.name} | Fábrica de Peluches`,
      description: item.seo.description,
      images: [{ url: image, width: 896, height: 1195, alt: item.heroImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.name} | Fábrica de Peluches`,
      description: item.seo.description,
      images: [image],
    },
  }
}

export function renderLineLanding(category: "cojines" | "cervicales", item: LineLanding) {
  const route = CATEGORY_ROUTE[category]
  const cheapest = item.sizes.reduce((min, size) => (size.price < min.price ? size : min), item.sizes[0])

  const product = productSchema({
    name: item.name,
    image: item.heroImage,
    images: item.lifestyle.map((image) => image.src),
    description: item.seo.description,
    price: cheapest.price,
    currency: "COP",
    url: `${SITE}/${route}/${item.slug}`,
    variants: item.sizes.map((size) => ({ label: size.label, price: size.price })),
  })

  const faq = faqSchema(item.faq.map((entry) => ({ q: entry.q, a: entry.a })))

  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", item: SITE },
    { name: CATEGORY_LABEL[category], item: `${SITE}/${category}` },
    { name: item.name, item: `${SITE}/${route}/${item.slug}` },
  ])

  const related = getLineLandings(category)
    .filter((other) => other.slug !== item.slug)
    .map((other) => ({
      slug: other.slug,
      name: other.name,
      image: other.heroImage,
      price: other.sizes.reduce((min, size) => (size.price < min.price ? size : min), other.sizes[0]).price,
    }))

  const lifestyle = item.lifestyle.filter((image) => publicFileExists(image.src))
  const occasions = item.occasions
    .filter((occasion) => !occasion.src || publicFileExists(occasion.src))
    .map((occasion) => ({ ...occasion, src: occasion.src && publicFileExists(occasion.src) ? occasion.src : undefined }))
  const workshop = item.workshop && publicFileExists(item.workshop.src) ? item.workshop : undefined

  return (
    <>
      <JsonLd data={product} />
      <JsonLd data={faq} />
      <JsonLd data={breadcrumbs} />
      <PlushLandingPage
        plush={{ ...item, lifestyle, occasions, workshop }}
        related={related}
        categoryLabel={CATEGORY_LABEL[category]}
        routePrefix={route}
        mercadoLibreUrl={getMercadoLibreUrl(item.name)}
      />
    </>
  )
}

export function findLineLanding(category: "cojines" | "cervicales", slug: string) {
  return getLineLanding(category, slug)
}

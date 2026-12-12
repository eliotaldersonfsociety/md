import fs from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import PlushLandingPage from "@/components/plush-landing"
import { JsonLd, breadcrumbSchema, faqSchema, productSchema } from "@/components/json-ld"
import { getOtherPlushLandings, getPlushLanding, plushLandings } from "@/lib/plush-landings"
import { plushOccasions } from "@/lib/line-landings"
import { getMercadoLibreUrl } from "@/lib/mercadolibre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

// Las fotos de catálogo se agregan al repo por separado. Si todavía no están,
// la página se arma solo con las fotos reales del producto en vez de mostrar imágenes rotas.
function publicFileExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath))
  } catch {
    return false
  }
}

interface PlushPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return plushLandings.map((plush) => ({ slug: plush.slug }))
}

export async function generateMetadata({ params }: PlushPageProps): Promise<Metadata> {
  const { slug } = await params
  const plush = getPlushLanding(slug)

  if (!plush) {
    return {
      title: "Peluche no encontrado",
      robots: { index: false, follow: false },
    }
  }

  const image = `${SITE}${plush.heroImage}`

  return {
    title: { absolute: `${plush.seo.title} | Fábrica de Peluches` },
    description: plush.seo.description,
    keywords: plush.keywords,
    authors: [{ name: "Fábrica de Peluches" }],
    creator: "Fábrica de Peluches",
    publisher: "Fábrica de Peluches",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `/peluche/${plush.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "es_CO",
      alternateLocale: ["es_VE"],
      url: `${SITE}/peluche/${plush.slug}`,
      siteName: "Fábrica de Peluches",
      title: `${plush.name} | Fábrica de Peluches`,
      description: plush.seo.description,
      images: [
        {
          url: image,
          width: 896,
          height: 1196,
          alt: plush.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${plush.name} | Fábrica de Peluches`,
      description: plush.seo.description,
      images: [image],
    },
  }
}

export default async function PlushPage({ params }: PlushPageProps) {
  const { slug } = await params
  const plush = getPlushLanding(slug)

  if (!plush) notFound()

  const allInUsd = plush.sizes.every((size) => typeof size.usd === "number")
  const offerPrice = (size: { price: number; usd?: number }) => (allInUsd ? (size.usd as number) : size.price)
  const cheapest = plush.sizes.reduce((min, size) => (size.price < min.price ? size : min), plush.sizes[0])

  const product = productSchema({
    name: plush.name,
    image: plush.heroImage,
    images: plush.lifestyle.map((image) => image.src),
    description: plush.seo.description,
    price: offerPrice(cheapest),
    currency: allInUsd ? "USD" : "COP",
    url: `${SITE}/peluche/${plush.slug}`,
    variants: plush.sizes.map((size) => ({ label: size.label, price: offerPrice(size) })),
  })

  const faq = faqSchema(plush.faq.map((item) => ({ q: item.q, a: item.a })))

  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", item: SITE },
    { name: "Peluches", item: `${SITE}/peluches` },
    { name: plush.name, item: `${SITE}/peluche/${plush.slug}` },
  ])

  const lifestyle = plush.lifestyle.filter((image) => publicFileExists(image.src))
  const workshop = plush.workshop && publicFileExists(plush.workshop.src) ? plush.workshop : undefined

  const occasions = (plushOccasions[plush.slug] ?? [])
    .filter((occasion) => !occasion.src || publicFileExists(occasion.src))
    .map((occasion) => ({ ...occasion, src: occasion.src && publicFileExists(occasion.src) ? occasion.src : undefined }))

  const related = getOtherPlushLandings(plush.slug).map((other) => ({
    slug: other.slug,
    name: other.name,
    image: other.heroImage,
    price: other.sizes.reduce((min, size) => (size.price < min.price ? size : min), other.sizes[0]).price,
  }))

  return (
    <>
      <JsonLd data={product} />
      <JsonLd data={faq} />
      <JsonLd data={breadcrumbs} />
      <PlushLandingPage
        plush={{ ...plush, lifestyle, occasions, workshop }}
        related={related}
        mercadoLibreUrl={getMercadoLibreUrl(plush.name)}
      />
    </>
  )
}

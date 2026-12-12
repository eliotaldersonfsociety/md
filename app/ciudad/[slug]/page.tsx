import type { Metadata } from "next"
import CityClient from "./city-client"
import { getCityBySlug } from "@/lib/cities-data"
import { getCityContent } from "@/lib/cities-content"
import { extraCityContent } from "@/lib/cities-content-extra"
import { restCityContent } from "@/lib/cities-content-rest"
import { JsonLd, breadcrumbSchema, storeSchema } from "@/components/json-ld"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

interface CityPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { getAllCities } = await import("@/lib/cities-data")
  const cities = getAllCities()
  return cities.map((city) => ({ slug: city.slug }))
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { slug } = await params
  const city = getCityBySlug(slug)

  if (!city) {
    return {
      title: "Ciudad no encontrada | Fábrica de Peluches",
      robots: { index: false, follow: true },
    }
  }

  const content = getCityContent(slug) ?? extraCityContent[slug] ?? restCityContent[slug]
  const countryText = city.country === "colombia" ? "Colombia" : city.country === "estados-unidos" ? "Estados Unidos" : "Venezuela"
  const departmentText = city.department || city.state || ""

  // Ciudades con contenido propio: título y descripción escritos para esa plaza.
  const title = content?.title ?? `Peluches y Regalos en ${city.name}`
  const description =
    content?.description ??
    `Peluches personalizados, cojines y regalos únicos en ${city.name}, ${departmentText}, ${countryText}. Envíos a ${city.name} y toda la región.`

  // Las ciudades con contenido propio ya traen un título redactado (con marca incluida).
  // Las demás usan el patrón anterior.
  const absoluteTitle = content ? title : `${title} | Fábrica de Peluches`

  return {
    title: { absolute: absoluteTitle },
    description,
    keywords: [
      `peluches en ${city.name}`,
      `peluches gigantes en ${city.name}`,
      `regalos personalizados en ${city.name}`,
      `cojines en ${city.name}`,
      `peluches al por mayor ${city.name}`,
      `envío de peluches a ${city.name}`,
      `peluches ${countryText}`,
    ],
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
      canonical: `/ciudad/${city.slug}`,
    },
    openGraph: {
      type: "website",
      locale: city.country === "colombia" ? "es_CO" : city.country === "estados-unidos" ? "es_US" : "es_VE",
      alternateLocale: city.country === "colombia" ? ["es_VE"] : city.country === "estados-unidos" ? ["es_VE"] : ["es_CO"],
      url: `${SITE}/ciudad/${city.slug}`,
      siteName: "Fábrica de Peluches",
      title: `${title} | Fábrica de Peluches`,
      description,
      images: [
        {
          url: `${SITE}/images/logo.webp`,
          width: 1200,
          height: 630,
          alt: `Peluches y regalos personalizados en ${city.name} - Fábrica de Peluches`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Fábrica de Peluches`,
      description,
      images: [`${SITE}/images/logo.webp`],
    },
  }
}

export default async function CityPage({ params }: CityPageProps) {
  const { slug } = await params
  const city = getCityBySlug(slug)

  if (!city) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Ciudad no encontrada</h1>
          <p className="text-muted-foreground">Lo sentimos, no encontramos información para esta ciudad.</p>
        </div>
      </main>
    )
  }

  const content = getCityContent(slug) ?? extraCityContent[slug] ?? restCityContent[slug]

  const cityStore = {
    ...storeSchema,
    "@id": `${SITE}/ciudad/${city.slug}#store`,
    url: `${SITE}/ciudad/${city.slug}`,
    description:
      content?.description ??
      `Peluches, cojines y regalos personalizados con envío a ${city.name}.`,
    areaServed: [
      { "@type": "City", name: city.name },
      { "@type": "Country", name: city.country === "colombia" ? "Colombia" : city.country === "estados-unidos" ? "Venezuela" : "Venezuela" },
    ],
  }

  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", item: SITE },
    { name: `Peluches en ${city.name}`, item: `${SITE}/ciudad/${city.slug}` },
  ])

  return (
    <>
      <JsonLd data={cityStore} />
      <JsonLd data={breadcrumbs} />
      <CityClient city={city} content={content} />
    </>
  )
}

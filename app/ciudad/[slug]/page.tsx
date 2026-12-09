import type { Metadata } from "next"
import CityClient from "./city-client"
import { getCityBySlug } from "@/lib/cities-data"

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
    return { title: "Ciudad no encontrada | Fábrica de Peluches" }
  }

  const overrides: Record<string, { title: string; description: string }> = {
    caracas: {
      title: "Peluches en Caracas con Entrega",
      description: "Peluches gigantes, cojines y arreglos con entrega en Caracas. Precios claros en dólares y bolívares. Pide por WhatsApp y coordinamos la entrega.",
    },
    maracaibo: {
      title: "Peluches en Maracaibo y el Zulia",
      description: "Peluches gigantes, cojines y regalos con entrega en Maracaibo y el Zulia. Al detal y al mayor. Pide por WhatsApp y te decimos cuánto tarda.",
    },
    cucuta: {
      title: "Peluches en Cúcuta y el Táchira",
      description: "Fábrica de peluches en la frontera: entrega en Cúcuta, San Antonio y Rubio, y despacho a toda Venezuela y Colombia. Pide por WhatsApp.",
    },
  }
  const override = overrides[city.slug]
  const cityTitle = override?.title ?? `Peluches y Regalos en ${city.name}`

  const countryText = city.country === 'colombia' ? 'Colombia' : 'Venezuela'
  const departmentText = city.department || city.state || ''

  return {
    title: { absolute: `${cityTitle} | Fábrica de Peluches`.length <= 60 ? `${cityTitle} | Fábrica de Peluches` : cityTitle },
    description: override?.description ?? `Peluches personalizados, cojines y regalos únicos en ${city.name}, ${departmentText}, ${countryText}. Envíos a ${city.name} y toda la región.`,
    keywords: [
      `peluches en ${city.name}`,
      `regalos personalizados en ${city.name}`,
      `cojines en ${city.name}`,
      `peluches personalizados en ${city.name}`,
      `regalos en ${city.name}`,
      `envío a ${city.name}`,
      `peluches ${countryText}`,
      `regalos ${countryText}`,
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
      languages: {
        "es-co": `/ciudad/${city.slug}`,
        "es-ve": `/ciudad/${city.slug}?country=ve`,
        "x-default": `/ciudad/${city.slug}`,
      },
    },
    openGraph: {
      type: "website",
      locale: "es_CO",
      alternateLocale: ["es_VE"],
      url: `https://www.fabricadepeluchesmundodisney.com/ciudad/${city.slug}`,
      siteName: "Fábrica de Peluches",
      title: `Peluches y Regalos Personalizados en ${city.name} | Fábrica de Peluches`,
      description: `Peluches personalizados, cojines y regalos únicos en ${city.name}, ${departmentText}, ${countryText}.`,
      images: [
        {
          url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
          width: 1200,
          height: 630,
          alt: `Peluches y regalos personalizados en ${city.name} - Fábrica de Peluches`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Peluches y Regalos Personalizados en ${city.name} | Fábrica de Peluches`,
      description: `Peluches personalizados en ${city.name}, ${departmentText}, ${countryText}. Envíos a toda la región.`,
      images: ["https://www.fabricadepeluchesmundodisney.com/images/logo.webp"],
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

  return <CityClient city={city} />
}

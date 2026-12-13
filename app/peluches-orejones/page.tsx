import { SIZE_LADDER } from "@/lib/catalog-config"
import type { Metadata } from "next"
import CategoryPage from "@/components/category-page"
import { withUsdPrices } from "@/lib/usd-prices"
import { allProducts } from "@/lib/products-data"

export const metadata: Metadata = {
  title: { absolute: "Peluches Orejones y Conejos Grandes" },
  description: "Conejos y peluches orejones de orejas largas, en varios tamaños. Un regalo distinto con envío a Venezuela y Colombia. Pide por WhatsApp.",
  keywords: [
    "peluches orejones",
    "peluches orejas largas",
    "peluches orejon",
    "peluche con orejas largas",
    "peluches tiernos orejones",
    "peluches bonitos orejones",
    "peluche orejon colombia",
    "peluche orejon venezuela",
    "regalo peluche orejon",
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
    canonical: "/peluches-orejones",
    languages: {
      "es-co": "/peluches-orejones",
      "es-ve": "/peluches-orejones?country=ve",
      "x-default": "/peluches-orejones",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://www.fabricadepeluchesmundodisney.com/peluches-orejones",
    siteName: "Fábrica de Peluches",
    title: "Peluches Orejones | Peluches con Orejas Largas",
    description: "Colección de peluches orejones con orejas largas. Gatos, conejos, perros y más. Perfectos para regalar.",
    images: [
      {
        url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Peluches Orejones - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches Orejones | Peluches con Orejas Largas",
    description: "Colección de peluches orejones con orejas largas. Gatos, conejos, perros y más.",
    images: ["https://www.fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
  canonical: "/peluches-orejones",
}

const FEATURES = ["Suavidad", "Relleno antialérgico", "Durabilidad", "Fácil lavado"]

const orejonesProducts = allProducts
  .filter((p) => {
    if (p.category !== "peluches") return false
    const name = p.name.toLowerCase()
    return name.includes("orejon") || name.includes("orejón")
  })
  .map((p) => ({
    ...p,
    features: FEATURES,
  }))

const fallbackProducts = [
  {
    id: 117,
    name: "Peluche Orejon Conejo Nino",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/17.webp",
    rating: 4.5,
    reviews: 53,
    description: "Peluche Orejon Conejo Niño, un conejito de peluche con orejas largas. Su tamaño de 60cm lo hace ideal para abrazar. Perfecto para niños que aman los animales.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: SIZE_LADDER.s40.priceCop, priceUsd: SIZE_LADDER.s40.usd, wholesalePrice: SIZE_LADDER.s40.wholesalePriceCop, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: SIZE_LADDER.s60.priceCop, priceUsd: SIZE_LADDER.s60.usd, wholesalePrice: SIZE_LADDER.s60.wholesalePriceCop, stock: 15 },
    ],
    stock: 20,
  },
  {
    id: 118,
    name: "Peluche Orejon Coneja Nina",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/18.webp",
    rating: 4.4,
    reviews: 48,
    description: "Peluche Orejon Coneja Niña, una conejita de peluche con orejas largas. Perfecta para niñas que aman los animales. Su diseño suave invita a muchos abrazos.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: SIZE_LADDER.s40.priceCop, priceUsd: SIZE_LADDER.s40.usd, wholesalePrice: SIZE_LADDER.s40.wholesalePriceCop, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: SIZE_LADDER.s60.priceCop, priceUsd: SIZE_LADDER.s60.usd, wholesalePrice: SIZE_LADDER.s60.wholesalePriceCop, stock: 15 },
    ],
    stock: 16,
  },
  {
    id: 119,
    name: "Peluche Orejon Perro Nino",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/19.webp",
    rating: 4.5,
    reviews: 51,
    description: "Peluche Orejon Perro Niño, un perrito de peluche con orejas largas. Ideal para niños que sueñan con un perrito. Hecho con materiales blandas y seguros para jugar.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: SIZE_LADDER.s40.priceCop, priceUsd: SIZE_LADDER.s40.usd, wholesalePrice: SIZE_LADDER.s40.wholesalePriceCop, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: SIZE_LADDER.s60.priceCop, priceUsd: SIZE_LADDER.s60.usd, wholesalePrice: SIZE_LADDER.s60.wholesalePriceCop, stock: 15 },
    ],
    stock: 18,
  },
  {
    id: 120,
    name: "Peluche Orejon Perra Nina",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/20.webp",
    rating: 4.4,
    reviews: 46,
    description: "Peluche Orejon Perra Niña, una perrita de peluche con orejas largas. Perfecta para consentir a las niñas amantes de los perritos. Fabricada con Felpa de alta calidad.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: SIZE_LADDER.s40.priceCop, priceUsd: SIZE_LADDER.s40.usd, wholesalePrice: SIZE_LADDER.s40.wholesalePriceCop, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: SIZE_LADDER.s60.priceCop, priceUsd: SIZE_LADDER.s60.usd, wholesalePrice: SIZE_LADDER.s60.wholesalePriceCop, stock: 15 },
    ],
    stock: 11,
  },
]

const products = orejonesProducts.length > 0 ? orejonesProducts : fallbackProducts

export default async function PeluchesOrejonesPage() {
  return (
    <CategoryPage
      title="Peluches Orejones"
      description="Peluches con orejas largas para consentir. Gatos, conejos, perros y más. El regalo ideal para niños, parejas y amantes de los animales."
      products={await withUsdPrices(products)}
      category="peluches"
      variantLabel="Tamaño"
      stockPerVariant
    />
  )
}

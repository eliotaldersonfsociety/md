import type { Metadata } from "next"
import CategoryPage from "@/components/category-page"
import { allProducts } from "@/lib/products-data"

export const metadata: Metadata = {
  title: "Peluches Gigantes | Fábrica de Peluches",
  description: "Colección de peluches gigantes de gran tamaño (1 metro, 90cm, 100cm). Perfectos para regalar en cumpleaños, aniversarios y fechas especiales. Envíos a todo Colombia y Venezuela.",
  keywords: [
    "peluches gigantes",
    "peluches grandes",
    "peluches 1 metro",
    "peluches 100cm",
    "peluches 90cm",
    "peluches de gran tamaño",
    "peluches gigantes colombia",
    "peluches gigantes venezuela",
    "peluche grande para regalar",
    "peluche de 1 metro",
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
    canonical: "/peluches-gigantes",
    languages: {
      "es-co": "/peluches-gigantes",
      "es-ve": "/peluches-gigantes?country=ve",
      "x-default": "/peluches-gigantes",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://fabricadepeluchesmundodisney.com/peluches-gigantes",
    siteName: "Fábrica de Peluches",
    title: "Peluches Gigantes | Fábrica de Peluches",
    description: "Colección de peluches gigantes de gran tamaño (1 metro, 90cm, 100cm). Perfectos para regalar. Envíos a Colombia y Venezuela.",
    images: [
      {
        url: "https://fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Peluches Gigantes - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches Gigantes | Fábrica de Peluches",
    description: "Colección de peluches gigantes de gran tamaño. Perfectos para regalar.",
    images: ["https://fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
  canonical: "/peluches-gigantes",
}

const FEATURES = ["Suavidad", "Relleno antialérgico", "Durabilidad", "Fácil lavado"]

const giantProducts = allProducts
  .filter((p) => {
    if (p.category !== "peluches") return false
    return p.variants?.some((v) => {
      const label = v.label.toLowerCase()
      return label.includes("100cm") || label.includes("90cm") || label.includes("1.5") || label.includes("1 metro")
    })
  })
  .map((p) => ({
    ...p,
    badge: "Gigante",
    badgeColor: "bg-[#e91e63]",
    features: FEATURES,
  }))

const fallbackProducts = [
  {
    id: 116,
    name: "Peluche Drini Dragon",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/16.webp",
    rating: 4.7,
    reviews: 71,
    badge: "Gigante",
    badgeColor: "bg-[#e91e63]",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 50000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 100000, wholesalePrice: 55000, stock: 15 },
      { id: "v4", label: "#4 - 100cm", price: 150000, wholesalePrice: 85000, stock: 5 },
    ],
    stock: 19,
  },
  {
    id: 121,
    name: "Peluche Mia la Osa",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/21.webp",
    rating: 4.9,
    reviews: 46,
    badge: "Gigante",
    badgeColor: "bg-[#e91e63]",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 0 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 0 },
      { id: "v4", label: "#4 - 90cm", price: 150000, wholesalePrice: 85000, stock: 5 },
    ],
    stock: 11,
  },
  {
    id: 122,
    name: "Peluche Sam el Oso",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/22.webp",
    rating: 4.9,
    reviews: 46,
    badge: "Gigante",
    badgeColor: "bg-[#e91e63]",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 0 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 0 },
      { id: "v4", label: "#4 - 90cm", price: 150000, wholesalePrice: 85000, stock: 5 },
    ],
    stock: 11,
  },
]

const products = giantProducts.length > 0 ? giantProducts : fallbackProducts

export default function PeluchesGigantesPage() {
  return (
    <CategoryPage
      title="Peluches Gigantes"
      description="Peluches de gran tamaño para abrazar con fuerza. Tamaños de 90cm, 100cm y más. El regalo ideal para cumpleaños, aniversarios y ocasiones especiales."
      products={products}
      category="peluches"
      variantLabel="Tamaño"
      stockPerVariant
    />
  )
}

import type { Metadata } from "next"
import CategoryPage from "@/components/category-page"
import { getProductsWithStock, getVariantsByProductId, upsertProductVariants } from "@/db/actions"

export const metadata: Metadata = {
  title: "Peluches Tiernos y Bonitos | Fábrica de Peluches",
  description: "Colección de peluches tiernos, bonitos y originales. Envíos a todo Colombia y Venezuela. Perfectos para regalar en cumpleaños, aniversarios y fechas especiales.",
  canonical: "/peluches",
}

const FEATURES = ["Suavidad", "Relleno antialérgico", "Durabilidad", "Fácil lavado"]

const products = [
  {
    id: 101,
    name: "Peluche Milo Gato",
    price: 45000,
    image: "/images/arreglos/peluches/1.webp",
    rating: 4.8,
    reviews: 128,
    badge: "Nuevo",
    badgeColor: "bg-green-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 102,
    name: "Peluche Mimi Gata",
    price: 52000,
    image: "/images/arreglos/peluches/2.webp",
    rating: 4.7,
    reviews: 95,
    badge: "Top Ventas",
    badgeColor: "bg-primary",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 103,
    name: "Peluche Bubu Mono",
    price: 68000,
    image: "/images/arreglos/peluches/3.webp",
    rating: 4.6,
    reviews: 82,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 104,
    name: "Peluche Lala Mona",
    price: 55000,
    image: "/images/arreglos/peluches/4.webp",
    rating: 4.5,
    reviews: 67,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 105,
    name: "Peluche Dodo Conejo",
    price: 48000,
    image: "/images/arreglos/peluches/5.webp",
    rating: 4.6,
    reviews: 73,
    badge: "Nuevo",
    badgeColor: "bg-green-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 106,
    name: "Peluche Buny Coneja",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/6.webp",
    rating: 4.4,
    reviews: 58,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 107,
    name: "Peluche Max Perro",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/7.webp",
    rating: 4.5,
    reviews: 61,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 108,
    name: "Peluche Kira Perra",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/8.webp",
    rating: 4.5,
    reviews: 55,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 109,
    name: "Peluche Roco Toro",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/9.webp",
    rating: 4.4,
    reviews: 49,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 110,
    name: "Peluche Mura Vaca",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/10.webp",
    rating: 4.5,
    reviews: 52,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 111,
    name: "Peluche Nube Oveja",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/11.webp",
    rating: 4.6,
    reviews: 63,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 112,
    name: "Peluche Kimi Oveja",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/12.webp",
    rating: 4.4,
    reviews: 47,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 113,
    name: "Peluche Gino Jirafa",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/13.webp",
    rating: 4.5,
    reviews: 56,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 114,
    name: "Peluche Jira Jirafa",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/14.webp",
    rating: 4.4,
    reviews: 44,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 115,
    name: "Peluche Drako Dragon",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/15.webp",
    rating: 4.6,
    reviews: 69,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 116,
    name: "Peluche Drini Dragon",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/16.webp",
    rating: 4.7,
    reviews: 71,
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 50000, wholesalePrice: 35000 },
      { id: "v3", label: "#3 - 60cm", price: 100000, wholesalePrice: 55000 },
      { id: "v4", label: "#4 - 100cm", price: 150000, wholesalePrice: 85000 },
    ]
  },
  {
    id: 117,
    name: "Peluche Orejon Conejo Nino",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/17.webp",
    rating: 4.5,
    reviews: 53,
    description: "Peluche Orejon Conejo Niño, un conejito de peluche con orejas largas estilo orejones. Su tamaño de 60cm lo hace ideal para abrazar. Perfecto para niños que aman los animales.",
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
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
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 119,
    name: "Peluche Orejon Perro Nino",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/19.webp",
    rating: 4.5,
    reviews: 51,
    description: "Peluche Orejon Perro Niño, un perrito de peluche con orejas largas. Ideal para niños que sueñan con un perrito. Hecho con materiales blandas y seguros.",
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 120,
    name: "Peluche Orejon Perra Nina",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/20.webp",
    rating: 4.4,
    reviews: 46,
    description: "Peluche Orejon Perra Niña, una perrita de peluche con orejas largas. Perfecta para consentir a las niñas amantes de los perritos.",
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    features: FEATURES,
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 20 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 15 },
    ]
  },
  {
    id: 121,
    name: "Peluche Mia la Osa",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/21.webp",
    rating: 4.9,
    reviews: 46,
    description: "Peluche Mia la Osa, una osita de peluche con orejas largas. Su tamaño de 90cm es ideal para abrazar con fuerza. El regalo perfecto para consentir a tu pareja o niño.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 0 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 0 },
      { id: "v4", label: "#4 - 90cm", price: 150000, wholesalePrice: 85000, stock: 5 },
    ]
  },
  {
    id: 122,
    name: "Peluche Sam el Oso",
    price: 42000,
    originalPrice: 50000,
    image: "/images/arreglos/peluches/22.webp",
    rating: 4.9,
    reviews: 46,
    description: "Peluche Sam el Oso, un osito de peluche con orejas largas. Disponible en 90cm. Fabricado con Felpa de alta calidad y relleno antialérgico.",
    features: FEATURES,
    category: "peluches",
    variants: [
      { id: "v2", label: "#2 - 40cm", price: 60000, wholesalePrice: 35000, stock: 0 },
      { id: "v3", label: "#3 - 60cm", price: 120000, wholesalePrice: 55000, stock: 0 },
      { id: "v4", label: "#4 - 90cm", price: 150000, wholesalePrice: 85000, stock: 5 },
    ]
  },
]

export default async function PeluchesPage() {
  try {
    const dbProducts = await getProductsWithStock()
    const stockMap = new Map<number, number>()
    const variantStocksMap = new Map<number, Map<string, number>>()

    for (const p of dbProducts) {
      if (p.category_id === 2) {
        stockMap.set(p.id, p.stock)
      }
      const variantRows = await getVariantsByProductId(p.id)
      if (variantRows.length > 0) {
        const variantMap = new Map<string, number>()
        for (const v of variantRows) {
          variantMap.set(v.label.trim(), v.stock)
        }
        variantStocksMap.set(p.id, variantMap)
      }
    }

    const productsWithStock = products.map(p => {
      const variants = p.variants ? p.variants.map(v => {
        const storedVariantStock = variantStocksMap.get(p.id)?.get(v.label.trim())
        const productStock = stockMap.get(p.id) ?? 0
        const fallbackStock = p.variants!.length > 0 ? Math.floor(productStock / p.variants!.length) : 0
        return {
          ...v,
          stock: (storedVariantStock ?? (v as any).stock ?? fallbackStock)
        } as typeof v & { stock: number }
      }) : p.variants

      return {
        ...p,
        stock: variants ? variants.reduce((sum, v) => sum + ((v as any).stock ?? 0), 0) : (stockMap.get(p.id) ?? 0),
        variants
      }
    })

    await Promise.all(
      productsWithStock
        .filter(p => p.variants && p.variants.length > 0)
        .map(p => upsertProductVariants(p.id, p.variants!.map(v => ({
          label: v.label,
          price: v.price,
          wholesalePrice: (v as any).wholesalePrice,
          stock: (v as any).stock ?? 0
        }))))
    )

    return (
      <CategoryPage
        title="Peluches"
        description="Descubre nuestra coleccion de peluches tiernos y suaves. Perfectos para regalar o para consentirte."
        products={productsWithStock}
        category="peluches"
        variantLabel="Tamaño"
        stockPerVariant
      />
    )
  } catch {
    return (
      <CategoryPage
        title="Peluches"
        description="Descubre nuestra coleccion de peluches tiernos y suaves. Perfectos para regalar o para consentirte."
        products={products}
        category="peluches"
        variantLabel="Tamaño"
        stockPerVariant
      />
    )
  }
}




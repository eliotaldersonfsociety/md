import type { Metadata } from "next"
import ArreglosSanCristobal from "./arreglos-san-cristobal"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Arreglos de Peluche con Globo en San Cristóbal" },
  description:
    "Arreglo de peluche con globo, papel y moño para San Cristóbal y todo Táchira, con pago contra entrega. 40 cm 55.000 COP, 60 cm 75.000 COP y 1 metro 125.000 COP. Sucursal en Rubio.",
  keywords: [
    "arreglos de peluche san cristobal",
    "peluches san cristobal tachira",
    "arreglo de peluche con globo tachira",
    "peluches a domicilio san cristobal",
    "peluche con globo san cristobal",
    "regalos a domicilio san cristobal tachira",
    "peluches al mayor tachira",
    "fabrica de peluches tachira",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: {
    canonical: "/arreglos-peluches-san-cristobal",
    languages: {
      "es-co": "/arreglos-peluches-san-cristobal",
      "es-ve": "/arreglos-peluches-san-cristobal?country=ve",
      "x-default": "/arreglos-peluches-san-cristobal",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/arreglos-peluches-san-cristobal`,
    siteName: "Fábrica de Peluches",
    title: "Arreglos de Peluche con Globo en San Cristóbal",
    description:
      "Peluche con globo, papel y moño para San Cristóbal y todo Táchira, desde 55.000 COP con el arreglo incluido. Sucursal en Rubio.",
    images: [{ url: `${SITE}/images/peluches/arreglos/9.webp`, width: 900, height: 1200, alt: "Arreglo de peluche con globo de corazón que dice te amo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arreglos de Peluche con Globo en San Cristóbal",
    description: "Peluche con globo, papel y moño para San Cristóbal y Táchira, desde 55.000 COP con el arreglo incluido.",
    images: [`${SITE}/images/peluches/arreglos/9.webp`],
  },
}

const faq = [
  {
    q: "¿Tienen sede en Táchira?",
    a: "Sí. La fábrica está en Cúcuta y tenemos sucursal en Rubio, estado Táchira. Por eso los pedidos de San Cristóbal y del resto del estado salen de la ruta más corta, no de un intermediario.",
  },
  {
    q: "¿Cuánto cuesta el arreglo de peluche para San Cristóbal?",
    a: "55.000 pesos el peluche de 40 cm, 75.000 el de 60 cm y 125.000 el de 1 metro, con el arreglo incluido: globo metálico, papel, moño y cinta. Desde Venezuela el precio se ve en dólares.",
  },
  {
    q: "¿Qué mensajes trae el globo?",
    a: "Te amo, te quiero, feliz cumpleaños, feliz día, felicitaciones o el número de la edad. Se elige al hacer el pedido.",
  },
  {
    q: "¿Cómo se entrega en San Cristóbal?",
    a: "Con MRW o Zoom, las dos transportadoras con las que trabajamos en Táchira, y con pago contra entrega: pagas cuando recibes el arreglo. El valor del envío se cotiza según la zona.",
  },
  {
    q: "¿Se puede retirar en Rubio?",
    a: "Escríbenos antes de pagar y te confirmamos si el pedido se puede coordinar para retiro en la sucursal, según el modelo y la fecha.",
  },
  {
    q: "¿Hacen arreglos al por mayor para tiendas de Táchira?",
    a: "Sí. El precio al por mayor aplica desde 100 unidades, con catálogo en dólares y precios sin IVA. Se puede combinar peluche suelto y arreglos en el mismo pedido.",
  },
  {
    q: "¿Cómo se paga desde Venezuela?",
    a: "En Táchira puedes pagar contra entrega, cuando recibes el arreglo. Si prefieres pagar antes, se recibe en bolívares, en dólares o en Binance/USDT.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Arreglo de peluche con globo para San Cristóbal",
      description:
        "Peluche con globo metálico, papel, moño y cinta, con despacho a San Cristóbal y todo Táchira desde la sucursal de Rubio.",
      image: [
        `${SITE}/images/peluches/arreglos/9.webp`,
        `${SITE}/images/peluches/arreglos/15.webp`,
        `${SITE}/images/peluches/arreglos/23.webp`,
      ],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: [
        { "@type": "Offer", name: "Peluche 40 cm", priceCurrency: "COP", price: "55000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-san-cristobal` },
        { "@type": "Offer", name: "Peluche 60 cm", priceCurrency: "COP", price: "75000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-san-cristobal` },
        { "@type": "Offer", name: "Peluche 1 metro", priceCurrency: "COP", price: "125000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-san-cristobal` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: "Arreglos de peluche", item: `${SITE}/floristeria` },
        { "@type": "ListItem", position: 3, name: "San Cristóbal", item: `${SITE}/arreglos-peluches-san-cristobal` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArreglosSanCristobal faq={faq} />
    </>
  )
}

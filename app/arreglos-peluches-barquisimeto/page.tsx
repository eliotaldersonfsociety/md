import type { Metadata } from "next"
import ArreglosBarquisimeto from "./arreglos-barquisimeto"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Arreglos de Peluche con Globo en Barquisimeto" },
  description:
    "Arreglo de peluche con globo, papel y moño para Barquisimeto. 40 cm 55.000 COP, 60 cm 75.000 COP y 1 metro 125.000 COP, con el arreglo incluido. Envío por MRW, Zoom y Tealca.",
  keywords: [
    "arreglos de peluche barquisimeto",
    "arreglo de peluche con globo barquisimeto",
    "peluches a domicilio barquisimeto",
    "peluche con globo barquisimeto",
    "arreglos con peluches barquisimeto",
    "regalos a domicilio barquisimeto",
    "peluche con globo precio",
    "arreglo de peluche 60 cm",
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
    canonical: "/arreglos-peluches-barquisimeto",
    languages: {
      "es-co": "/arreglos-peluches-barquisimeto",
      "es-ve": "/arreglos-peluches-barquisimeto?country=ve",
      "x-default": "/arreglos-peluches-barquisimeto",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/arreglos-peluches-barquisimeto`,
    siteName: "Fábrica de Peluches",
    title: "Arreglos de Peluche con Globo en Barquisimeto",
    description:
      "Peluche con globo, papel y moño, con el arreglo incluido. Desde 55.000 COP. Envío a Barquisimeto por MRW, Zoom y Tealca.",
    images: [{ url: `${SITE}/images/peluches/arreglos/18.webp`, width: 900, height: 1200, alt: "Arreglo de peluche con globo de corazón que dice te amo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arreglos de Peluche con Globo en Barquisimeto",
    description: "Peluche con globo, papel y moño para Barquisimeto, desde 55.000 COP con el arreglo incluido.",
    images: [`${SITE}/images/peluches/arreglos/18.webp`],
  },
}

const faq = [
  {
    q: "¿Cuánto cuesta un arreglo de peluche con globo para Barquisimeto?",
    a: "55.000 pesos el peluche de 40 cm, 75.000 el de 60 cm y 125.000 el de 1 metro. El arreglo va incluido: globo metálico, papel, moño y cinta no se cobran aparte. Fuera de Colombia el precio se muestra en dólares.",
  },
  {
    q: "¿Qué incluye el arreglo?",
    a: "El peluche que elijas, un globo metálico con el mensaje (te amo, te quiero, feliz cumpleaños, feliz día, felicitaciones o el número de la edad), papel, moño y cinta. Llega armado, no en piezas.",
  },
  {
    q: "¿Puedo escoger el peluche y el mensaje del globo?",
    a: "Sí. Tenemos más de 60 modelos y el globo va con el mensaje que pidas. Si es un cumpleaños, también hay globos con el número de la edad.",
  },
  {
    q: "¿Cómo llega a Barquisimeto?",
    a: "Se despacha desde la fábrica y viaja por MRW, Zoom o Tealca. El valor del envío depende de la ciudad y de la zona de entrega, así que se cotiza al confirmar el pedido y se suma aparte.",
  },
  {
    q: "¿Cuánto se demora?",
    a: "El arreglo se arma cuando se confirma el pedido y el pago. Después el tiempo depende de la transportadora: en Barquisimeto suele ser de dos a cuatro días hábiles. Si lo necesitas para una fecha exacta, dínoslo al pedir para armarlo con margen.",
  },
  {
    q: "¿Cómo se paga?",
    a: "En Colombia por Nequi o Daviplata. Desde Venezuela se puede pagar en bolívares, en dólares o en Binance/USDT.",
  },
  {
    q: "¿Hacen arreglos para empresas o por cantidad?",
    a: "Sí. Para pedidos grandes o para regalos de empresa hay precio al por mayor: se pide desde 100 unidades y el catálogo va en dólares, sin IVA.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Arreglo de peluche con globo",
      description:
        "Peluche con globo metálico, papel, moño y cinta. Tres tamaños: 40 cm, 60 cm y 1 metro. El arreglo va incluido en el precio.",
      image: [
        `${SITE}/images/peluches/arreglos/18.webp`,
        `${SITE}/images/peluches/arreglos/16.webp`,
        `${SITE}/images/peluches/arreglos/21.webp`,
      ],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: [
        { "@type": "Offer", name: "Peluche 40 cm", priceCurrency: "COP", price: "55000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-barquisimeto` },
        { "@type": "Offer", name: "Peluche 60 cm", priceCurrency: "COP", price: "75000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-barquisimeto` },
        { "@type": "Offer", name: "Peluche 1 metro", priceCurrency: "COP", price: "125000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-barquisimeto` },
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
        { "@type": "ListItem", position: 3, name: "Barquisimeto", item: `${SITE}/arreglos-peluches-barquisimeto` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArreglosBarquisimeto faq={faq} />
    </>
  )
}

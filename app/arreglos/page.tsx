import type { Metadata } from "next"
import CityLanding from "@/components/city-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Arreglos de Peluche con Globo: Precios y Ciudades" },
  description:
    "Arreglo de peluche con globo metálico, papel, moño y cinta. 40 cm 55.000 COP, 60 cm 75.000 COP y 1 metro 125.000 COP, arreglo incluido. Envíos en Colombia y Táchira.",
  keywords: [
    "arreglos de peluche",
    "arreglo de peluche con globo",
    "arreglos con peluches precio",
    "peluche con globo",
    "arreglo de peluche 40 cm",
    "arreglo de peluche 60 cm",
    "arreglo de peluche 1 metro",
    "arreglos de peluche barquisimeto",
    "arreglos de peluche san cristobal",
    "arreglos de peluche rubio",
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
    canonical: "/arreglos",
    languages: {
      "es-co": "/arreglos",
      "es-ve": "/arreglos?country=ve",
      "x-default": "/arreglos",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/arreglos`,
    siteName: "Fábrica de Peluches",
    title: "Arreglos de Peluche con Globo: Precios y Ciudades",
    description:
      "Peluche con globo metálico, papel, moño y cinta. 40 cm 55.000 COP, 60 cm 75.000 COP y 1 metro 125.000 COP.",
    images: [{ url: `${SITE}/images/peluches/arreglos/3.webp`, width: 900, height: 900, alt: "Peluche con globo de corazón rojo que dice te amo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arreglos de Peluche con Globo: Precios y Ciudades",
    description: "Peluche con globo metálico, papel y moño desde 55.000 COP. Envíos en Colombia y Táchira.",
    images: [`${SITE}/images/peluches/arreglos/3.webp`],
  },
}

const faq = [
  {
    q: "¿Cuánto cuesta un arreglo de peluche con globo?",
    a: "55.000 pesos con peluche de 40 cm, 75.000 con el de 60 cm y 125.000 con el de 1 metro. El globo metálico, el papel, el moño y la cinta van incluidos. Desde Venezuela el precio se ve en dólares.",
  },
  {
    q: "¿Qué lleva el arreglo?",
    a: "El peluche del tamaño que elijas, un globo metálico con el mensaje o el número de la edad, papel de regalo, moño y cinta. Se entrega armado.",
  },
  {
    q: "¿En qué ciudades se entrega?",
    a: "En Colombia se despacha a todo el país. En Venezuela el arreglo se arma en la sucursal de Rubio, estado Táchira, y se entrega en Rubio, San Cristóbal y el resto del estado por MRW o Zoom.",
  },
  {
    q: "¿Se puede pagar contra entrega?",
    a: "En Táchira sí: pagas cuando recibes el arreglo. En Colombia se coordina por WhatsApp al momento del pedido.",
  },
  {
    q: "¿El globo viene inflado?",
    a: "En entrega local sí. Para envío por transportadora va desinflado, porque el globo metálico no soporta el transporte inflado; se infla al recibirlo.",
  },
  {
    q: "¿Puedo elegir el peluche y el mensaje?",
    a: "Sí. Hay más de 60 modelos de peluche y el globo puede ir con te amo, te quiero, feliz cumpleaños, feliz día, felicitaciones o el número de la edad.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Arreglo de peluche con globo",
      description:
        "Peluche con globo metálico, papel de regalo, moño y cinta. Se arma en la fábrica de Cúcuta y en la sucursal de Rubio, estado Táchira.",
      image: [
        `${SITE}/images/peluches/arreglos/3.webp`,
        `${SITE}/images/peluches/arreglos/5.webp`,
        `${SITE}/images/peluches/arreglos/11.webp`,
      ],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: [
        { "@type": "Offer", name: "Peluche 40 cm", priceCurrency: "COP", price: "55000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos` },
        { "@type": "Offer", name: "Peluche 60 cm", priceCurrency: "COP", price: "75000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos` },
        { "@type": "Offer", name: "Peluche 1 metro", priceCurrency: "COP", price: "125000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
}

export default function ArreglosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CityLanding
        whatsappText="Hola, quiero un arreglo de peluche con globo. ¿Me ayudan con el tamaño y el mensaje?"
        h1="Arreglos de peluche con globo"
        intro="Un peluche con globo metálico, papel de regalo, moño y cinta, armado en la fábrica. Se elige el tamaño del peluche y el mensaje del globo, y sale listo para entregar."
        prices={[
          { label: "Peluche de 40 cm", cop: 55000 },
          { label: "Peluche de 60 cm", cop: 75000 },
          { label: "Peluche de 1 metro", cop: 125000 },
        ]}
        priceNote="Arreglo incluido: globo metálico, papel de regalo, moño y cinta."
        gallery={[
          { src: "/images/peluches/arreglos/3.webp", alt: "Peluche con globo de corazón rojo que dice te amo" },
          { src: "/images/peluches/arreglos/5.webp", alt: "Peluche con globo rosado que dice te amo" },
          { src: "/images/peluches/arreglos/11.webp", alt: "Peluche con globo de estrella que dice te quiero" },
        ]}
        bullets={[
          "Globo metálico con el mensaje que pidas o con el número de la edad",
          "Más de 60 modelos de peluche para escoger",
          "Armado en la fábrica, no llega desarmado",
          "Entrega en Colombia y en Táchira, con contra entrega en el estado",
        ]}
        blocks={[
          { title: "Qué incluye", text: "El peluche del tamaño que elijas, globo metálico, papel de regalo, moño y cinta. El precio ya lleva el arreglo." },
          { title: "Colombia", text: "Se despacha desde la fábrica de Cúcuta a todo el país. El envío se cotiza según la ciudad y el peso." },
          { title: "Táchira", text: "En Rubio y San Cristóbal el arreglo se arma en la sucursal y se entrega por MRW o Zoom, con pago contra entrega." },
          { title: "El mensaje del globo", text: "Te amo, te quiero, feliz cumpleaños, feliz día, felicitaciones, o el número de la edad." },
        ]}
        steps={[
          "Escoges el tamaño del peluche: 40 cm, 60 cm o 1 metro.",
          "Nos dices el mensaje del globo y el día en que lo necesitas.",
          "Coordinamos la entrega o el despacho según la ciudad.",
          "En Táchira pagas contra entrega, cuando lo recibes.",
        ]}
        sections={[
          {
            title: "Por qué el arreglo va armado desde la fábrica",
            paragraphs: [
              "Un arreglo con globo se daña cuando se manda desarmado o cuando el globo viaja inflado. Por eso el peluche se elige, se empaca con papel y se cierra con moño y cinta antes de salir: lo que llega se entrega tal cual.",
              "El globo metálico va desinflado en los envíos por transportadora y se infla al recibirlo, así llega entero. En entrega local sí va inflado.",
            ],
          },
        ]}
        faq={faq}
        links={[
          { href: "/arreglos-peluches-rubio", title: "Rubio", text: "Sucursal propia, contra entrega y entrega el mismo día coordinando." },
          { href: "/arreglos-peluches-san-cristobal", title: "San Cristóbal", text: "Para todo el estado Táchira, por MRW o Zoom." },
          { href: "/arreglos-peluches-barquisimeto", title: "Barquisimeto", text: "El arreglo con globo para Lara." },
          { href: "/peluches", title: "Peluches", text: "Los más de 60 modelos de la fábrica, sin globo." },
        ]}
        ctaSecondary={{ href: "/envios", label: "Ver envíos y transportadoras" }}
        footnote="Precios de arreglo, con globo, papel, moño y cinta incluidos. El peluche suelto tiene su propio precio en la tienda."
        breadcrumb={[]}
        current="Arreglos de peluche"
      />
    </>
  )
}

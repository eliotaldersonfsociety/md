import type { Metadata } from "next"
import CityLanding from "@/components/city-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Arreglos de Peluche con Globo en Rubio, Táchira" },
  description:
    "Arreglo de peluche con globo, papel y moño armado en Rubio, con pago contra entrega. 40 cm 55.000 COP, 60 cm 75.000 COP y 1 metro 125.000 COP. Sucursal propia.",
  keywords: [
    "arreglos de peluche rubio",
    "arreglo de peluche con globo rubio tachira",
    "peluches rubio tachira",
    "arreglos rubio estado tachira",
    "peluche con globo rubio",
    "regalos a domicilio rubio tachira",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/arreglos-peluches-rubio" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/arreglos-peluches-rubio`,
    siteName: "Fábrica de Peluches",
    title: "Arreglos de Peluche con Globo en Rubio, Táchira",
    description: "Armado en Rubio, con pago contra entrega. Desde 55.000 COP con el arreglo incluido.",
    images: [{ url: `${SITE}/images/peluches/arreglos/3.webp`, width: 900, height: 1200, alt: "Arreglo de peluche con globo de corazón que dice te amo" }],
  },
}

const faq = [
  {
    q: "¿Dónde se arma el arreglo si estoy en Rubio?",
    a: "En nuestra sucursal de Rubio. La fábrica está en Cúcuta y la sucursal del lado venezolano, así que el arreglo se arma aquí mismo y no tiene que cruzar el país.",
  },
  {
    q: "¿Se puede pagar contra entrega?",
    a: "Sí. En Rubio y en el resto de Táchira se puede pagar cuando recibes el arreglo. Es la forma que más nos piden, porque no hay que pagar por adelantado.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "55.000 pesos el peluche de 40 cm, 75.000 el de 60 cm y 125.000 el de 1 metro, con el globo, el papel, el moño y la cinta incluidos. Desde Venezuela el precio se ve en dólares.",
  },
  {
    q: "¿Qué globos hay?",
    a: "Corazón, estrella, redondo y el número de la edad. Con mensaje de te amo, te quiero, feliz cumpleaños, feliz día o felicitaciones.",
  },
  {
    q: "¿Cómo llega si estoy en otra parte de Táchira?",
    a: "Por MRW o Zoom, las dos transportadoras con las que trabajamos en el estado. El valor se cotiza según la zona y también se puede pagar contra entrega.",
  },
  {
    q: "¿Puedo recogerlo en la sucursal?",
    a: "Sí, coordinando antes por WhatsApp para que el arreglo esté listo el día que lo necesitas.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Arreglo de peluche con globo en Rubio",
      description: "Peluche con globo metálico, papel, moño y cinta, armado en la sucursal de Rubio, estado Táchira. Pago contra entrega.",
      image: [`${SITE}/images/peluches/arreglos/3.webp`, `${SITE}/images/peluches/arreglos/5.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: [
        { "@type": "Offer", name: "Peluche 40 cm", priceCurrency: "COP", price: "55000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-rubio` },
        { "@type": "Offer", name: "Peluche 60 cm", priceCurrency: "COP", price: "75000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-rubio` },
        { "@type": "Offer", name: "Peluche 1 metro", priceCurrency: "COP", price: "125000", availability: "https://schema.org/InStock", url: `${SITE}/arreglos-peluches-rubio` },
      ],
    },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CityLanding
        whatsappText="Hola, quiero un arreglo de peluche con globo en Rubio. ¿Se puede pagar contra entrega?"
        h1="Arreglos de peluche con globo en Rubio"
        intro="Peluche con globo metálico, papel, moño y cinta, armado en nuestra sucursal de Rubio. En Táchira se paga contra entrega: pagas cuando lo recibes."
        badge={{ title: "Contra entrega en Táchira", text: "Pagas al recibir el arreglo, no por adelantado. Se despacha con MRW o Zoom, o lo retiras en la sucursal de Rubio." }}
        prices={[
          { label: "Peluche de 40 cm", cop: 55000 },
          { label: "Peluche de 60 cm", cop: 75000 },
          { label: "Peluche de 1 metro", cop: 125000 },
        ]}
        priceNote="Arreglo incluido: globo metálico, papel, moño y cinta."
        gallery={[
          { src: "/images/peluches/arreglos/3.webp", alt: "Peluche con globo de corazón rojo que dice te amo" },
          { src: "/images/peluches/arreglos/5.webp", alt: "Peluche con globo rosado que dice te amo" },
          { src: "/images/peluches/arreglos/11.webp", alt: "Peluche con globo de estrella que dice te quiero" },
        ]}
        bullets={[
          "Armado en Rubio, no llega armado desde otra ciudad",
          "Globo con el mensaje que pidas o con el número de la edad",
          "Más de 60 modelos de peluche para escoger",
          "Pago contra entrega en todo Táchira",
        ]}
        blocks={[
          { title: "Sucursal propia", text: "La fábrica está en Cúcuta y la sucursal en Rubio: el arreglo se arma del lado venezolano." },
          { title: "Contra entrega", text: "Pagas cuando recibes. Sin pagar por adelantado ni transferencias antes de ver el arreglo." },
          { title: "MRW y Zoom", text: "Las dos transportadoras con las que trabajamos en Táchira, con el envío cotizado por zona." },
          { title: "Retiro en la sucursal", text: "Si estás en Rubio, coordinas por WhatsApp y lo retiras el día que lo necesitas." },
        ]}
        steps={[
          "Escoges el peluche y el tamaño: 40 cm, 60 cm o 1 metro.",
          "Nos dices el mensaje del globo y el día en que lo necesitas.",
          "Coordinamos la entrega en Rubio o el despacho por MRW o Zoom.",
          "Pagas contra entrega, cuando lo recibes.",
        ]}
        sections={[
          {
            title: "Por qué en Rubio es distinto",
            paragraphs: [
              "Un arreglo con globo tiene un problema cuando se manda de lejos: el globo se desinfla o se golpea en el camino. Aquí no, porque el arreglo se arma en la sucursal de Rubio y sale armado para pocas cuadras o para el resto del estado.",
              "Además, en Táchira trabajamos con pago contra entrega. Eso resuelve la objeción más común: mucha gente no quiere pagar por adelantado un regalo que no ha visto. Con contra entrega, el arreglo llega, se revisa y se paga ahí.",
            ],
          },
        ]}
        faq={faq}
        links={[
          { href: "/arreglos-peluches-san-cristobal", title: "San Cristóbal", text: "El mismo arreglo para el resto del estado." },
          { href: "/peluches-a-domicilio-rubio", title: "Peluches a domicilio", text: "Peluche suelto, sin globo, para Rubio." },
          { href: "/peluches-al-mayor-rubio", title: "Al por mayor", text: "Para tiendas de Rubio y de Táchira." },
          { href: "/peluches", title: "Peluches", text: "Los más de 60 modelos de la fábrica." },
        ]}
        ctaSecondary={{ href: "/floristeria", label: "Ver todos los arreglos" }}
        footnote="Precios de arreglo. El peluche suelto tiene su propio precio en la tienda."
        breadcrumb={[{ href: "/floristeria", label: "Arreglos de peluche" }]}
        current="Rubio"
      />
    </>
  )
}

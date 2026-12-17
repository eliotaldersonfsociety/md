import type { Metadata } from "next"
import CapibaraLanding from "./capibara-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Cojín de Capibara: 3 diseños, precio y envío" },
  description:
    "Cojín de capibara de 35 cm con tres diseños propios: en tina con naranjas, con patito en el lomo y con su cría. Precio 25.000 COP, envío a Colombia y Venezuela.",
  keywords: [
    "cojin de capibara",
    "cojín capibara",
    "capibara cojin",
    "cojin capibara precio",
    "cojin capibara colombia",
    "cojin capibara venezuela",
    "cojin de capibara grande",
    "capibara peluche",
    "cojin capibara original",
    "cojin capibara 35 cm",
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
    canonical: "/cojines-capibara",
    languages: {
      "es-co": "/cojines-capibara",
      "es-ve": "/cojines-capibara?country=ve",
      "x-default": "/cojines-capibara",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/cojines-capibara`,
    siteName: "Fábrica de Peluches",
    title: "Cojín de Capibara: 3 diseños, precio y envío",
    description:
      "Tres cojines de capibara de diseño propio, de 35 cm. Precio 25.000 COP. Envíos a Colombia y Venezuela desde la fábrica.",
    images: [{ url: `${SITE}/images/cojines/capibara-tina.webp`, width: 900, height: 900, alt: "Cojín de capibara en tina de madera con naranjas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cojín de Capibara: 3 diseños, precio y envío",
    description: "Cojines de capibara de 35 cm, diseño propio de la fábrica. Precio 25.000 COP y envío a Colombia y Venezuela.",
    images: [`${SITE}/images/cojines/capibara-tina.webp`],
  },
}

const faq = [
  {
    q: "¿Cuánto cuesta el cojín de capibara?",
    a: "25.000 pesos colombianos. Si entras desde Venezuela o desde otro país, la página te muestra el valor en dólares al cambio del día.",
  },
  {
    q: "¿Qué medidas tiene?",
    a: "Es el mismo cojín cuadrado de siempre: 35 cm por lado. Es el tamaño que se abraza y el que se ve bien encima de una cama o de un sofá.",
  },
  {
    q: "¿Cuántos diseños hay?",
    a: "Tres: el capibara metido en una tina de madera con naranjas, el capibara con un patito amarillo en el lomo, y el capibara con su cría entre naranjitas. Son diseños de la fábrica, no de marca licenciada.",
  },
  {
    q: "¿Se puede pedir con un nombre o una foto?",
    a: "Sí. El cojín personalizado con foto o con nombre se hace aparte y cuesta US$35. Nos pasas la imagen y te confirmamos cómo queda antes de imprimir.",
  },
  {
    q: "¿Cómo se pide?",
    a: "Eliges el diseño, lo agregas al pedido y pagas por Nequi, Daviplata o Binance/USDT. También puedes escribirnos por WhatsApp y te tomamos el pedido a mano.",
  },
  {
    q: "¿Hacen envíos a Colombia y Venezuela?",
    a: "Sí. En Colombia por Interrapidísimo y Servientrega; en Venezuela por MRW, Zoom y Tealca. El envío se cotiza según la ciudad y se suma después de confirmar el pedido, porque el precio depende del destino.",
  },
  {
    q: "¿Se puede lavar?",
    a: "Sí, a máquina en ciclo suave y dentro de una funda. Se seca a la sombra, sin secadora caliente.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Cojín de Capibara",
      description:
        "Cojín cuadrado de 35 cm con capibara estampado, en tres diseños de la fábrica: en tina con naranjas, con patito en el lomo y con su cría.",
      image: [
        `${SITE}/images/cojines/capibara-tina.webp`,
        `${SITE}/images/cojines/capibara-patito.webp`,
        `${SITE}/images/cojines/capibara-cria.webp`,
      ],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "25000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/cojines-capibara`,
      },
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
        { "@type": "ListItem", position: 2, name: "Cojines", item: `${SITE}/cojines` },
        { "@type": "ListItem", position: 3, name: "Cojín de capibara", item: `${SITE}/cojines-capibara` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CapibaraLanding faq={faq} />
    </>
  )
}

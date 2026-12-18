import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Caja de Regalo con Peluche: qué lleva y cuánto cuesta" },
  description:
    "Caja de regalo con peluche desde 30.000 COP: lata sorpresa con peluche de 30 cm dentro, 10 diseños y arreglo gratis. Se puede personalizar con nombre. Envío a Colombia y Venezuela.",
  keywords: [
    "caja de regalo con peluche",
    "caja sorpresa con peluche",
    "caja de regalo original",
    "lata con peluche",
    "regalo con peluche y sorpresa",
    "caja de regalo colombia",
    "caja de regalo venezuela",
    "regalo economico con peluche",
    "caja de regalo para amigo secreto",
    "detalle con peluche",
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
    canonical: "/caja-de-regalo-con-peluche",
    languages: {
      "es-co": "/caja-de-regalo-con-peluche",
      "es-ve": "/caja-de-regalo-con-peluche?country=ve",
      "x-default": "/caja-de-regalo-con-peluche",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/caja-de-regalo-con-peluche`,
    siteName: "Fábrica de Peluches",
    title: "Caja de Regalo con Peluche: qué lleva y cuánto cuesta",
    description: "Lata sorpresa con peluche de 30 cm dentro, 10 diseños y arreglo gratis. Desde 30.000 COP.",
    images: [{ url: `${SITE}/images/lata/1.webp`, width: 900, height: 900, alt: "Caja de regalo con peluche dentro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caja de Regalo con Peluche: qué lleva y cuánto cuesta",
    description: "Lata sorpresa con peluche de 30 cm dentro, 10 diseños y arreglo gratis. Envío a Colombia y Venezuela.",
    images: [`${SITE}/images/lata/1.webp`],
  },
}

const faq = [
  {
    q: "¿Qué trae la caja de regalo?",
    a: "Una lata metálica con un peluche de 30 cm dentro, el arreglo con papel y moño, y una tarjeta para escribir el mensaje. La lata queda como caja para guardar cosas después.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "30.000 pesos colombianos la lata con el peluche de 30 cm. Desde Venezuela o desde otro país se ve el valor en dólares. El arreglo con papel y moño no se cobra aparte.",
  },
  {
    q: "¿Cuántos diseños hay?",
    a: "Diez latas con mensaje distinto: Te extraño, Me gustas, Te amo, TQM, Felicitaciones y varias de fútbol. Cada una lleva su peluche y su frase impresa en la tapa.",
  },
  {
    q: "¿Se puede personalizar con un nombre?",
    a: "Sí. El nombre va en la tarjeta y, si quieres, en el peluche. El cojín o el cervical con diseño propio se cotiza aparte, con la imagen a la vista.",
  },
  {
    q: "¿Sirve para amigo secreto o para la oficina?",
    a: "Es el regalo que más se pide para eso: cuesta menos que un peluche grande, se ve armado y trae sorpresa. Para grupos se puede pedir una lata de cada diseño.",
  },
  {
    q: "¿Cómo se envía?",
    a: "En Colombia por Interrapidísimo y Servientrega, de 2 a 5 días hábiles según la ciudad. En Venezuela por MRW, Zoom o Tealca, de 5 a 10 días hábiles. El envío se cotiza según el destino.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Caja de regalo con peluche (lata sorpresa)",
      description:
        "Lata metálica con un peluche de 30 cm dentro, arreglo con papel y moño y tarjeta. Diez diseños con mensaje distinto.",
      image: [`${SITE}/images/lata/1.webp`, `${SITE}/images/lata/3.webp`, `${SITE}/images/lata/5.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "30000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/caja-de-regalo-con-peluche`,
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
        { "@type": "ListItem", position: 2, name: "Latas", item: `${SITE}/latas` },
        { "@type": "ListItem", position: 3, name: "Caja de regalo con peluche", item: `${SITE}/caja-de-regalo-con-peluche` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Caja de regalo con peluche: la lata que se abre y sorprende"
        kicker="Desde 30.000 COP"
        intro="Una lata metálica con un peluche de 30 cm adentro, armada con papel y moño y con una tarjeta para tu mensaje. Es el regalo que se ve grande sin costar como un peluche de un metro, y el que más se pide para amigo secreto, cumpleaños de oficina y detalles de última hora. Hay diez diseños, cada uno con su frase en la tapa."
        hero={{ src: "/images/lata/1.webp", alt: "Lata de regalo abierta con peluche adentro" }}
        highlights={[
          { icon: "gift", title: "10 diseños", text: "Te extraño, Me gustas, Te amo, TQM, Felicitaciones y las de fútbol." },
          { icon: "package", title: "Peluche de 30 cm", text: "Va dentro de la lata, no al lado: se abre y aparece." },
          { icon: "check", title: "Arreglo gratis", text: "Papel, moño y tarjeta van incluidos en el precio." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Qué cuesta cada cosa"
        prices={[
          { label: "Lata con peluche de 30 cm", price: 30000, note: "Incluye arreglo con papel, moño y tarjeta." },
          { label: "Lata + peluche de 40 cm", price: 75000, note: "Si quieres que el peluche de la caja sea más grande, se arma aparte: 30.000 de la lata y 45.000 del peluche de 40 cm." },
          { label: "Nombre en la tarjeta", price: "Sin costo", note: "Nos dices qué escribir y va escrito a mano." },
        ]}
        pricesNote="Precios de la web. En Colombia se ven en pesos; desde Venezuela o desde otro país, en dólares. El envío se cotiza según la ciudad y se suma al confirmar el pedido."
        galleryTitle="Algunos diseños"
        gallery={[
          { src: "/images/lata/1.webp", alt: "Lata de regalo con peluche y mensaje", caption: "Lata con mensaje" },
          { src: "/images/lata/3.webp", alt: "Lata sorpresa con peluche adentro", caption: "Se abre y aparece el peluche" },
          { src: "/images/lata/5.webp", alt: "Lata de regalo armada con moño", caption: "Armada con papel y moño" },
          { src: "/images/lata/7.webp", alt: "Lata de regalo de fútbol", caption: "También hay de fútbol" },
          { src: "/images/lata/10.webp", alt: "Lata de regalo con tarjeta", caption: "Con tarjeta para tu mensaje" },
        ]}
        steps={[
          { title: "Eliges el diseño", text: "Mira las diez latas y escoge la frase que va con la persona." },
          { title: "Nos dices el mensaje", text: "El nombre y lo que quieres que diga la tarjeta." },
          { title: "Se arma", text: "Se mete el peluche, se arma con papel y moño y se cierra la lata." },
          { title: "Se despacha", text: "Te pasamos la guía de la transportadora el mismo día que sale." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles según la transportadora."
        shippingDetail="La lata viaja armada y protegida. Si el pedido es para una fecha exacta, dinos la fecha al escribir y te confirmamos si alcanza a llegar."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Latas", href: "/latas" }, { label: "Caja de regalo con peluche" }]}
        waMessage="Hola, quiero una caja de regalo con peluche. ¿Me muestran los diseños?"
      />
    </>
  )
}

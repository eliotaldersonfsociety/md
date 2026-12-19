import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches sin relleno: precios y para qué sirven" },
  description: "Peluches sin relleno, el mismo peluche cosido y listo pero más barato: 40 cm 42.000 COP, 60 cm 60.000 y 1 metro 107.000. Pesan menos para transportar y se rellenan en casa.",
  keywords: [
    "peluches sin relleno",
    "peluche sin relleno precio",
    "peluches sin relleno colombia",
    "peluches sin relleno venezuela",
    "peluches para rellenar",
    "peluches al por mayor sin relleno",
    "peluches economicos por cantidad",
    "peluches para eventos sin relleno",
    "peluches sin relleno 40 cm",
    "peluches sin relleno 1 metro",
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
    canonical: "/peluches-sin-relleno",
    languages: {
      "es-co": "/peluches-sin-relleno",
      "es-ve": "/peluches-sin-relleno?country=ve",
      "x-default": "/peluches-sin-relleno",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-sin-relleno`,
    siteName: "Fábrica de Peluches",
    title: "Peluches sin relleno: precios y para qué sirven",
    description: "Peluches sin relleno, el mismo peluche cosido y listo pero más barato: 40 cm 42.000 COP, 60 cm 60.000 y 1 metro 107.000. Pesan menos para transportar y se rellenan en casa.",
    images: [{ url: `${SITE}/images/peluches/2.webp`, width: 900, height: 900, alt: "Peluches sin relleno: precios y para qué sirven" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches sin relleno: precios y para qué sirven",
    description: "Peluches sin relleno, el mismo peluche cosido y listo pero más barato: 40 cm 42.000 COP, 60 cm 60.000 y 1 metro 107.000. Pesan menos para transportar y se rellenan en casa.",
    images: [`${SITE}/images/peluches/2.webp`],
  },
}

const faq = [
  {
    q: "¿Qué es un peluche sin relleno?",
    a: "Es el mismo peluche, cosido y terminado, pero sin el relleno adentro. Se entrega plano. Sirve para quien lo va a rellenar, para transportarlo barato o para regalar la funda y que el otro lo arme.",
  },
  {
    q: "¿Cuánto más barato sale?",
    a: "3.000 menos en el de 40 cm, 5.000 menos en el de 60 cm y 8.000 menos en el de 1 metro, comparado con el mismo peluche con relleno. Los precios están en la tabla de arriba.",
  },
  {
    q: "¿Se puede rellenar en casa?",
    a: "Sí, con relleno de fibra hueca, el mismo que se usa para cojines. Se abre la costura de cierre, se rellena por partes y se vuelve a coser. Si no quieres coser, cualquier taller de costura lo hace en minutos.",
  },
  {
    q: "¿Viene con el arreglo?",
    a: "No. El arreglo con papel, moño y globo se hace sobre el peluche armado, así que el sin relleno va solo, envuelto para protegerlo.",
  },
  {
    q: "¿Hay precio al mayor?",
    a: "Sí. Para varias unidades iguales se aplica el precio al mayor, que es 20 % menos que el de la web. Dinos cuántas unidades y te confirmamos el total.",
  },
  {
    q: "¿Cómo se envía?",
    a: "Como va plano, ocupa mucho menos que el armado: en una caja entran varios. Se envía por Interrapidísimo y Servientrega en Colombia (2 a 3 días hábiles a Cúcuta, 3 a 5 al resto) y por MRW, Zoom o Tealca en Venezuela (5 a 10 días hábiles).",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluche sin relleno",
      description: "Peluche cosido y terminado, entregado sin relleno, en 40 cm, 60 cm y 1 metro. Más económico y más liviano para transportar.",
      image: [`${SITE}/images/peluches/2.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "42000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/peluches-sin-relleno`,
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
        { "@type": "ListItem", position: 2, name: "Peluches", item: `${SITE}/peluches` },
        { "@type": "ListItem", position: 3, name: "Peluches sin relleno", item: SITE }
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches sin relleno: el mismo peluche, más barato y más liviano"
        kicker="Precio por unidad y al mayor"
        intro="Es el peluche de siempre, cosido y terminado, pero sin el relleno adentro. Se entrega plano. Sale más barato, ocupa la mitad en la caja y pesa menos, que es lo que importa cuando se llevan varios a un evento o cuando se venden para rellenar. Aquí están los tres tamaños con su precio."
        hero={{ src: "/images/peluches/2.webp", alt: "Peluche sin relleno entregado plano" }}
        highlights={[
          { icon: "package", title: "Va plano", text: "Ocupa mucho menos en la caja y abarata el transporte." },
          { icon: "check", title: "Más barato", text: "3.000 menos en 40 cm, 5.000 en 60 cm y 8.000 en 1 metro." },
          { icon: "gift", title: "Para rellenar o regalar", text: "Se rellena en casa con fibra hueca o se regala la funda." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Precio por tamaño, sin relleno"
        prices={[
          { label: "Peluche 40 cm sin relleno", price: 42000, note: "3.000 menos que con relleno." },
          { label: "Peluche 60 cm sin relleno", price: 60000, note: "5.000 menos que con relleno." },
          { label: "Peluche 1 metro sin relleno", price: 107000, note: "8.000 menos que el precio normal con relleno." },
          { label: "Al mayor (varias unidades)", price: "20 % menos", note: "Sobre el precio de la web, para varias unidades iguales. Dinos cuántas y te confirmamos el total." },
        ]}
        pricesNote="Precios de la web en pesos colombianos; desde Venezuela o desde otro país se muestran en dólares. El envío se cotiza según la ciudad y se suma al confirmar el pedido."
        galleryTitle="Peluches de la fábrica"
        gallery={[
          { src: "/images/peluches/2.webp", alt: "Peluche de la fábrica", caption: "El mismo modelo, sin relleno" },
          { src: "/images/peluches/11.webp", alt: "Peluche mediano", caption: "40 cm" },
          { src: "/images/peluches/18.webp", alt: "Peluche grande", caption: "60 cm" },
        ]}
        steps={[
          { title: "Eliges tamaño", text: "40 cm, 60 cm o 1 metro, y el modelo del catálogo." },
          { title: "Cuentas unidades", text: "Para varias unidades iguales se aplica el precio al mayor." },
          { title: "Te confirmamos el total", text: "Con el envío por ciudad, antes de pagar." },
          { title: "Se despacha", text: "Va plano y protegido, con guía de la transportadora." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles según la transportadora."
        shippingDetail="Al ir sin relleno el paquete es más pequeño y el envío baja; para pedidos grandes se cotiza por volumen."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Peluches", href: "/peluches" }, { label: "Peluches sin relleno" }]}
        waMessage="Hola, quiero cotizar peluches sin relleno. ¿Me pasan precio por cantidad?"
      />
    </>
  )
}

import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches a Venezuela: cómo llegan y cuánto tardan" },
  description: "Peluches a Venezuela por MRW, Zoom o Tealca: 5 a 10 días hábiles según la transportadora, precios en dólares y pago por Binance en USDT. Contra entrega solo en Táchira.",
  keywords: [
    "peluches a venezuela",
    "peluches venezuela envio",
    "comprar peluches en venezuela",
    "peluches a domicilio venezuela",
    "envio de peluches a venezuela mrw",
    "peluches venezuela precio",
    "peluches caracas envio",
    "peluches maracaibo envio",
    "peluches valencia venezuela",
    "peluches tachira contra entrega",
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
    canonical: "/peluches-a-venezuela",
    languages: {
      "es-co": "/peluches-a-venezuela",
      "es-ve": "/peluches-a-venezuela?country=ve",
      "x-default": "/peluches-a-venezuela",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-a-venezuela`,
    siteName: "Fábrica de Peluches",
    title: "Peluches a Venezuela: cómo llegan y cuánto tardan",
    description: "Peluches a Venezuela por MRW, Zoom o Tealca: 5 a 10 días hábiles según la transportadora, precios en dólares y pago por Binance en USDT. Contra entrega solo en Táchira.",
    images: [{ url: `${SITE}/images/peluches/arreglos/1.webp`, width: 900, height: 900, alt: "Peluches a Venezuela: cómo llegan y cuánto tardan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches a Venezuela: cómo llegan y cuánto tardan",
    description: "Peluches a Venezuela por MRW, Zoom o Tealca: 5 a 10 días hábiles según la transportadora, precios en dólares y pago por Binance en USDT. Contra entrega solo en Táchira.",
    images: [`${SITE}/images/peluches/arreglos/1.webp`],
  },
}

const faq = [
  {
    q: "¿Cómo llega el peluche a Venezuela?",
    a: "Sale de la fábrica y viaja por MRW, Zoom o Tealca. El paquete va armado y protegido; te damos la guía con el número para que lo sigas en la página de la transportadora.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "Entre 5 y 10 días hábiles según la transportadora y la ciudad. No es un envío de un día para otro: si el regalo es para una fecha exacta, escríbenos con la fecha y te decimos si alcanza.",
  },
  {
    q: "¿En qué moneda se paga?",
    a: "Desde Venezuela la web muestra los precios en dólares. El pago se puede hacer por Binance en USDT o coordinar por WhatsApp con la persona que atiende el pedido.",
  },
  {
    q: "¿Hay contra entrega en Venezuela?",
    a: "Solo en Táchira: San Cristóbal y Rubio, donde el pedido se entrega en mano y se paga al recibir. En el resto del país se paga antes del despacho.",
  },
  {
    q: "¿El envío está incluido?",
    a: "No. El envío se cotiza según la ciudad y la transportadora, y se suma al total antes de pagar. No hay envío gratis.",
  },
  {
    q: "¿Qué pasa si el peluche llega con un problema?",
    a: "Se revisa con la transportadora y se repone o se devuelve el valor. Los envíos salen revisados y fotografíados antes de despachar.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluches a Venezuela",
      description: "Peluches y arreglos enviados a Venezuela por MRW, Zoom y Tealca, con precios en dólares y contra entrega en Táchira.",
      image: [`${SITE}/images/peluches/arreglos/1.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "45000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/peluches-a-venezuela`,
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
        { "@type": "ListItem", position: 2, name: "Envíos", item: `${SITE}/envios` },
        { "@type": "ListItem", position: 3, name: "Peluches a Venezuela", item: SITE }
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches a Venezuela: cómo llegan, cuánto tardan y cómo se pagan"
        kicker="MRW, Zoom y Tealca"
        intro="Desde la fábrica hasta la puerta en Venezuela. El pedido sale armado y protegido, viaja por MRW, Zoom o Tealca y llega en 5 a 10 días hábiles según la ciudad. Los precios se ven en dólares y el pago se coordina por WhatsApp o por Binance en USDT. Si estás en Táchira hay contra entrega en San Cristóbal y Rubio."
        hero={{ src: "/images/peluches/arreglos/1.webp", alt: "Peluche armado listo para enviar a Venezuela" }}
        highlights={[
          { icon: "truck", title: "Tres transportadoras", text: "MRW, Zoom y Tealca. Escogemos la que llegue mejor a tu ciudad." },
          { icon: "clock", title: "5 a 10 días hábiles", text: "Según la transportadora y la ciudad. Te damos la guía para seguirlo." },
          { icon: "check", title: "Contra entrega en Táchira", text: "San Cristóbal y Rubio: se paga al recibir." },
          { icon: "gift", title: "Precios en dólares", text: "Desde Venezuela la web muestra los valores en dólares, sin IVA." },
        ]}
        pricesTitle="Qué cuesta, según el tamaño"
        prices={[
          { label: "Peluche 40 cm", price: 45000, note: "El tamaño de detalle y de regalo de oficina." },
          { label: "Peluche 60 cm", price: 65000 },
          { label: "Peluche 1 metro", price: "Precio del día", note: "Tiene promoción de Navidad hasta el 24 de diciembre; el precio vigente está en /ofertas." },
          { label: "Arreglo de peluche con globo", price: 55000, note: "40 cm con globo, papel y moño. En Táchira, con contra entrega." },
          { label: "Cojín cuadrado 35 cm", price: 25000 },
          { label: "Lata con peluche de 30 cm", price: 30000 },
        ]}
        pricesNote="Los precios están en pesos colombianos; desde Venezuela la web los muestra en dólares. El envío se cotiza según la ciudad y la transportadora, y se suma al total antes de pagar."
        galleryTitle="Lo que más se envía"
        gallery={[
          { src: "/images/peluches/arreglos/1.webp", alt: "Arreglo de peluche con globo", caption: "Arreglo con globo" },
          { src: "/images/peluches/arreglos/5.webp", alt: "Peluche con moño", caption: "Con moño y papel" },
          { src: "/images/lata/1.webp", alt: "Lata con peluche", caption: "Lata con peluche" },
        ]}
        steps={[
          { title: "Eliges el peluche", text: "Del catálogo o armado como arreglo, según lo que quieras enviar." },
          { title: "Nos das la ciudad", text: "Con la ciudad cotizamos la transportadora y el envío." },
          { title: "Pagas", text: "Por Binance en USDT o como te indique quien atiende el pedido." },
          { title: "Se despacha", text: "Te pasamos la guía con el número para seguirlo hasta la entrega." },
        ]}
        shippingText="Venezuela: MRW, Zoom y Tealca, entre 5 y 10 días hábiles según la transportadora y la ciudad. Colombia: Interrapidísimo y Servientrega, 2 a 3 días hábiles en Cúcuta y 3 a 5 en el resto."
        shippingDetail="El envío se cotiza por ciudad y se suma al total. Contra entrega solo en San Cristóbal y Rubio (Táchira); en el resto del país se paga antes del despacho."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Envíos", href: "/envios" }, { label: "Peluches a Venezuela" }]}
        waMessage="Hola, quiero enviar un peluche a Venezuela. ¿Me cotizan el envío a mi ciudad?"
      />
    </>
  )
}

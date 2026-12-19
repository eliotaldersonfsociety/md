import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Cojines personalizados: con foto, con nombre o con diseño" },
  description: "Cojín personalizado con foto, nombre o el diseño que nos pases, hecho en la fábrica. El cojín cuadrado de 35 cm cuesta 25.000 COP; el personalizado se cotiza con la imagen a la vista.",
  keywords: [
    "cojines personalizados",
    "cojin personalizado",
    "cojin con foto",
    "cojin con nombre",
    "cojin personalizado precio",
    "cojines personalizados colombia",
    "cojines personalizados venezuela",
    "cojin con foto de mascota",
    "cojin personalizado para regalo",
    "cojin cuadrado 35 cm",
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
    canonical: "/cojines-personalizados",
    languages: {
      "es-co": "/cojines-personalizados",
      "es-ve": "/cojines-personalizados?country=ve",
      "x-default": "/cojines-personalizados",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/cojines-personalizados`,
    siteName: "Fábrica de Peluches",
    title: "Cojines personalizados: con foto, con nombre o con diseño",
    description: "Cojín personalizado con foto, nombre o el diseño que nos pases, hecho en la fábrica. El cojín cuadrado de 35 cm cuesta 25.000 COP; el personalizado se cotiza con la imagen a la vista.",
    images: [{ url: `${SITE}/images/cojines/1.webp`, width: 900, height: 900, alt: "Cojines personalizados: con foto, con nombre o con diseño" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cojines personalizados: con foto, con nombre o con diseño",
    description: "Cojín personalizado con foto, nombre o el diseño que nos pases, hecho en la fábrica. El cojín cuadrado de 35 cm cuesta 25.000 COP; el personalizado se cotiza con la imagen a la vista.",
    images: [`${SITE}/images/cojines/1.webp`],
  },
}

const faq = [
  {
    q: "¿Cuánto cuesta un cojín personalizado?",
    a: "El cojín cuadrado de 35 cm de catálogo cuesta 25.000 pesos. El personalizado, con foto o diseño propio, se cotiza aparte según la imagen y la cantidad de trabajo; te damos el valor cuando vemos la foto.",
  },
  {
    q: "¿Qué foto sirve?",
    a: "Una foto donde la cara o el motivo se vean grandes y con buena luz. No sirven capturas de pantalla borrosas ni fotos de grupo donde la cara queda del tamaño de una uña: en el cojín se pierde el detalle.",
  },
  {
    q: "¿Se puede con un nombre o una frase?",
    a: "Sí. El nombre, una fecha o una frase corta van impresos. Si la frase es larga la ajustamos al tamaño del cojín para que se lea completa.",
  },
  {
    q: "¿De qué tamaño es el cojín?",
    a: "35 cm por lado, el mismo cojín cuadrado de siempre: se abraza y se ve bien encima de la cama o del sofá.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "El personalizado se produce en 3 a 5 días hábiles después de que apruebas la prueba. Después va el envío: en Colombia 2 a 5 días hábiles según la ciudad y en Venezuela 5 a 10 según la transportadora.",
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
      name: "Cojín personalizado",
      description: "Cojín cuadrado de 35 cm con foto, nombre o diseño propio, hecho en la fábrica, con prueba antes de imprimir.",
      image: [`${SITE}/images/cojines/1.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "25000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/cojines-personalizados`,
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
        { "@type": "ListItem", position: 3, name: "Cojines personalizados", item: SITE }
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Cojines personalizados: con foto, con nombre o con tu diseño"
        kicker="Hecho en la fábrica"
        intro="El cojín es el regalo que se usa todos los días: queda en la cama, en el sofá o en la silla del trabajo. Nos mandas la foto o el nombre y lo imprimimos sobre el cojín cuadrado de 35 cm. Antes de imprimir te mostramos cómo queda, porque una foto borrosa en pantalla se ve mucho peor en tela."
        hero={{ src: "/images/cojines/1.webp", alt: "Cojín personalizado con diseño impreso" }}
        highlights={[
          { icon: "image", title: "Foto o nombre", text: "Una foto de la persona, la mascota o el logo; también un nombre o una frase corta." },
          { icon: "check", title: "Prueba antes", text: "Ves el diseño antes de imprimir. Si la cara no se reconoce, te lo decimos." },
          { icon: "ruler", title: "35 cm por lado", text: "El cojín cuadrado de siempre, el que se abraza y cabe en una silla." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Precios"
        prices={[
          { label: "Cojín cuadrado 35 cm de catálogo", price: 25000, note: "Con los diseños que ya tenemos, incluidos los de capibara." },
          { label: "Cojín personalizado con foto o nombre", price: "Se cotiza aparte", note: "Depende de la imagen y del trabajo. Te damos el valor con la foto a la vista." },
        ]}
        pricesNote="Desde Venezuela o desde otro país la página muestra los valores en dólares. En Colombia se ven en pesos. El envío se cotiza aparte según la ciudad."
        galleryTitle="Cojines de la fábrica"
        gallery={[
          { src: "/images/cojines/1.webp", alt: "Cojín cuadrado impreso", caption: "Cojín cuadrado" },
          { src: "/images/cojines/capibara-tina.webp", alt: "Cojín de capibara en tina", caption: "Diseño de capibara" },
          { src: "/images/cojines/capibara-patito.webp", alt: "Cojín de capibara con patito", caption: "Otro de los diseños propios" },
        ]}
        steps={[
          { title: "Mandas la foto", text: "O el nombre, o la frase. Por WhatsApp es lo más rápido." },
          { title: "Te pasamos la prueba", text: "Ves cómo queda impreso y el precio exacto antes de pagar." },
          { title: "Se imprime", text: "Con el diseño aprobado, entre 3 y 5 días hábiles." },
          { title: "Se despacha", text: "Te damos la guía para seguir el paquete." },
        ]}
        shippingText="En Colombia enviamos por Interrapidísimo y Servientrega: Cúcuta en 2 a 3 días hábiles y el resto del país en 3 a 5. En Venezuela, por MRW, Zoom o Tealca, entre 5 y 10 días hábiles según la transportadora."
        shippingDetail="El envío se cotiza según la ciudad y se suma al total cuando confirmamos el pedido."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Cojines", href: "/cojines" }, { label: "Cojines personalizados" }]}
        waMessage="Hola, quiero un cojín personalizado. Les mando la foto por aquí."
      />
    </>
  )
}

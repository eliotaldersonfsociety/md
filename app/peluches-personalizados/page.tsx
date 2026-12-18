import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"
import { oneMeterPriceCop, PROMO_END_LABEL } from "@/lib/promo-24-diciembre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

// El precio del metro depende de la promo vigente: se calcula en cada visita.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: { absolute: "Peluche Personalizado: con Foto, Nombre o Diseño Propio" },
  description:
    "Peluche personalizado con foto, nombre o el diseño que nos pases, hecho en la fábrica. Apruebas la prueba antes de producir. Hasta US$100 el peluche personalizado.",
  keywords: [
    "peluche personalizado",
    "peluches personalizados",
    "peluche con foto",
    "peluche con nombre",
    "peluche personalizado precio",
    "peluche personalizado colombia",
    "peluche personalizado venezuela",
    "cojin personalizado con foto",
    "peluche a medida",
    "peluche con el nombre",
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
    canonical: "/peluches-personalizados",
    languages: {
      "es-co": "/peluches-personalizados",
      "es-ve": "/peluches-personalizados?country=ve",
      "x-default": "/peluches-personalizados",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-personalizados`,
    siteName: "Fábrica de Peluches",
    title: "Peluche Personalizado: con Foto, Nombre o Diseño Propio",
    description: "Peluches personalizados hechos en la fábrica: foto, nombre o diseño propio, con prueba antes de producir.",
    images: [{ url: `${SITE}/images/peluches/13.webp`, width: 900, height: 900, alt: "Peluche personalizado hecho en la fábrica" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluche Personalizado: con Foto, Nombre o Diseño Propio",
    description: "Peluche personalizado con foto, nombre o diseño propio. Prueba antes de producir y envío a Colombia y Venezuela.",
    images: [`${SITE}/images/peluches/13.webp`],
  },
}

const faq = [
  {
    q: "¿Cuánto cuesta un peluche personalizado?",
    a: "Depende del diseño y del tamaño. El peluche personalizado se cotiza hasta US$100. El cojín y el cervical con diseño propio se cotizan aparte, con la imagen a la vista. Te damos el valor exacto cuando vemos la foto o el dibujo que quieres.",
  },
  {
    q: "¿Puedo mandar una foto de una persona o de una mascota?",
    a: "Sí. Con la foto hacemos el diseño y te lo mostramos antes de producir. Si la foto es borrosa o la cara queda muy pequeña en el peluche, te lo decimos antes de cobrar nada.",
  },
  {
    q: "¿Se puede con un nombre bordado o impreso?",
    a: "Sí. El nombre va en el peluche, en el cojín o en una tarjeta. Si el nombre es largo, lo ajustamos al tamaño para que se lea completo.",
  },
  {
    q: "¿Cuánto se demora?",
    a: "La producción toma entre 3 y 5 días hábiles después de que apruebas la prueba. Después va el envío: en Colombia 2 a 5 días hábiles según la ciudad, y en Venezuela 5 a 10 días hábiles según la transportadora.",
  },
  {
    q: "¿Hay un mínimo de unidades?",
    a: "No para el personalizado: se hace de una unidad. Para pedidos de muchas unidades iguales (empresas, eventos) se aplica precio al mayor, que es 20 % menos que el de la web.",
  },
  {
    q: "¿Cómo pago?",
    a: "En Colombia por Nequi o Daviplata; desde Venezuela o desde otro país por Binance en USDT. Si prefieres, te tomamos el pedido por WhatsApp y te pasamos los datos.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluche personalizado",
      description:
        "Peluche hecho en la fábrica con foto, nombre o diseño propio, en 40 cm, 60 cm o 1 metro, con prueba del diseño antes de producir.",
      image: [`${SITE}/images/peluches/13.webp`, `${SITE}/images/personajes/bubu.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: "100",
        availability: "https://schema.org/InStock",
        url: `${SITE}/peluches-personalizados`,
        description: "Precio máximo del peluche personalizado; el valor final depende del diseño y del tamaño.",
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
        { "@type": "ListItem", position: 3, name: "Peluche personalizado", item: `${SITE}/peluches-personalizados` },
      ],
    },
  ],
}

export default function Page() {
  const metro = oneMeterPriceCop()
  const metroNormal = 115000
  const promoActiva = metro !== metroNormal
  const formatCop = (v: number) => v.toLocaleString("es-CO") + " COP"

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluche personalizado: con foto, con nombre o con tu diseño"
        kicker="Hecho en la fábrica"
        intro="Nos mandas la foto, el dibujo o la idea y lo convertimos en peluche. Antes de producir te mostramos cómo queda, para que no haya sorpresas: si la cara no se reconoce o el nombre no cabe, te lo decimos ahí mismo. Se hace desde una unidad, en 40 cm, 60 cm o 1 metro."
        hero={{ src: "/images/peluches/13.webp", alt: "Peluche personalizado producido en la fábrica" }}
        highlights={[
          { icon: "image", title: "Foto o dibujo", text: "Sirve una foto de la persona, la mascota o el logo. También un dibujo a mano." },
          { icon: "check", title: "Prueba antes", text: "Ves el diseño antes de que se corte la tela. Si no te gusta, se ajusta." },
          { icon: "ruler", title: "Tres tamaños", text: "40 cm, 60 cm y 1 metro. El tamaño cambia el nivel de detalle que se puede lograr." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Precios"
        prices={[
          { label: "Peluche personalizado", price: "Hasta US$100", note: "El valor depende del diseño y del tamaño; te lo confirmamos con la foto a la vista." },
          { label: "Peluche de catálogo, 40 cm", price: 45000, note: "Sin personalizar, con el diseño que ya tenemos." },
          { label: "Peluche de catálogo, 60 cm", price: 65000 },
          { label: "Peluche de catálogo, 1 metro", price: metro, note: promoActiva ? `Precio en promoción hasta el ${PROMO_END_LABEL}. Después vuelve a ${formatCop(metroNormal)}.` : "Precio normal de la web." },
        ]}
        pricesNote="Desde Venezuela o desde otro país la página muestra los valores en dólares. En Colombia se ven en pesos. El envío se cotiza aparte según la ciudad."
        galleryTitle="Trabajos de la fábrica"
        gallery={[
          { src: "/images/peluches/13.webp", alt: "Peluche con diseño propio hecho en la fábrica", caption: "Peluche con diseño propio" },
          { src: "/images/personajes/bubu.webp", alt: "Peluche de personaje producido en la fábrica", caption: "Personajes y figuras" },
          { src: "/images/personajes/coneja.webp", alt: "Peluche de coneja con vestido", caption: "Con vestido y detalles" },
          { src: "/images/personajes/drako.webp", alt: "Peluche de dragón", caption: "Animales y fantasía" },
        ]}
        steps={[
          { title: "Mandas la idea", text: "Foto, dibujo o el nombre que quieres. Por WhatsApp es lo más rápido." },
          { title: "Te pasamos la prueba", text: "Ves cómo queda el diseño y el precio exacto antes de pagar." },
          { title: "Se produce", text: "Con el diseño aprobado, la producción toma de 3 a 5 días hábiles." },
          { title: "Se despacha", text: "Te damos la guía y el número de la transportadora para seguir el paquete." },
        ]}
        shippingText="En Colombia enviamos por Interrapidísimo y Servientrega: Cúcuta en 2 a 3 días hábiles y el resto del país en 3 a 5. En Venezuela, por MRW, Zoom o Tealca, entre 5 y 10 días hábiles según la transportadora."
        shippingDetail="El envío se cotiza según la ciudad y se suma al total cuando confirmamos el pedido. No cobramos envío por adelantado ni prometemos envío gratis."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Peluches", href: "/peluches" }, { label: "Peluche personalizado" }]}
        waMessage="Hola, quiero un peluche personalizado. Les mando la foto por aquí."
      />
    </>
  )
}

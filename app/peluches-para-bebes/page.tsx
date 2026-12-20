import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches para bebés: tamaños, materiales y precio" },
  description:
    "Peluches para bebés con relleno antialérgico y tela lavable: 40 cm 45.000 COP, 60 cm 65.000 y 1 metro. También cojines y orejones de niño y niña. Envío a Colombia y Venezuela.",
  keywords: [
    "peluches para bebes",
    "peluche para bebe",
    "peluches para recien nacido",
    "peluche antialergico",
    "peluche para bebe colombia",
    "peluche para bebe venezuela",
    "primer peluche del bebe",
    "peluches suaves para bebes",
    "cojin para bebe",
    "peluche orejon bebe",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: {
    canonical: "/peluches-para-bebes",
    languages: { "es-co": "/peluches-para-bebes", "es-ve": "/peluches-para-bebes?country=ve", "x-default": "/peluches-para-bebes" },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-para-bebes`,
    siteName: "Fábrica de Peluches",
    title: "Peluches para bebés: tamaños, materiales y precio",
    description: "Peluches con relleno antialérgico y tela lavable, en 40 cm, 60 cm y 1 metro.",
    images: [{ url: `${SITE}/images/peluches/11.webp`, width: 900, height: 900, alt: "Peluche suave para bebé" }],
  },
  twitter: { card: "summary_large_image", title: "Peluches para bebés: tamaños, materiales y precio", description: "Relleno antialérgico, tela lavable y tres tamaños.", images: [`${SITE}/images/peluches/11.webp`] },
}

const faq = [
  { q: "¿Desde qué edad se le puede dar un peluche a un bebé?", a: "Los peluches grandes son para decorar la cuna y la habitación desde el primer día; para que el bebé lo abrace y duerma con él, lo normal es esperar a que pase el primer año. Los de 40 cm son los que mejor se adaptan a sus manos cuando empieza a agarrar cosas." },
  { q: "¿El relleno es antialérgico?", a: "Sí. Todos los peluches llevan relleno antialérgico y tela suave que no destiñe. Si en la casa hay alergias fuertes, el cojín y el peluche se pueden lavar seguido sin que pierdan forma." },
  { q: "¿Se pueden lavar?", a: "Sí, a máquina en ciclo suave y dentro de una funda. Se secan a la sombra, sin secadora caliente, para que la tela no se apelmace." },
  { q: "¿Cuál es el tamaño recomendado para un recién nacido?", a: "Para la habitación, el de 1 metro o el de 60 cm, porque se ven grandes y adornan. Para que el bebé lo agarre cuando crezca, el de 40 cm. Muchos piden el par: uno grande de adorno y uno pequeño de uso." },
  { q: "¿Se puede personalizar con el nombre?", a: "Sí. El nombre va en el peluche o en una tarjeta, y el cojín con foto o diseño se cotiza aparte, con la imagen a la vista." },
  { q: "¿Cómo se envía?", a: "En Colombia por Interrapidísimo y Servientrega, de 2 a 5 días hábiles según la ciudad. En Venezuela por MRW, Zoom o Tealca, de 5 a 10 días hábiles. El envío se cotiza según el destino." },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluche para bebé",
      description: "Peluches para bebés con relleno antialérgico y tela lavable, en 40 cm, 60 cm y 1 metro.",
      image: [`${SITE}/images/peluches/11.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: { "@type": "Offer", priceCurrency: "COP", price: "45000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-para-bebes` },
    },
    { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: "Peluches", item: `${SITE}/peluches` },
        { "@type": "ListItem", position: 3, name: "Peluches para bebés", item: `${SITE}/peluches-para-bebes` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches para bebés: qué tamaño, qué material y cuánto cuesta"
        kicker="Relleno antialérgico y lavable"
        intro="El peluche es el primer regalo que muchos le hacen a un bebé, y también el que más se lava. Todos los de la fábrica llevan relleno antialérgico y tela suave que aguanta lavada. Aquí está qué tamaño sirve para qué, con el precio de cada uno, para no comprar uno enorme que solo decore ni uno pequeño que se pierda."
        hero={{ src: "/images/peluches/11.webp", alt: "Peluche suave para bebé" }}
        highlights={[
          { icon: "check", title: "Relleno antialérgico", text: "Tela suave que no destiñe y relleno que no se apelmaza." },
          { icon: "ruler", title: "Tres tamaños", text: "40 cm para las manos del bebé, 60 cm y 1 metro para la habitación." },
          { icon: "gift", title: "Con nombre", text: "Se puede poner el nombre en el peluche o en una tarjeta." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Tamaños y precios"
        prices={[
          { label: "Peluche 40 cm", price: 45000, note: "El que el bebé puede agarrar cuando empieza a sentarse." },
          { label: "Peluche 60 cm", price: 65000, note: "El tamaño de regalo clásico para la habitación." },
          { label: "Peluche 1 metro", price: "Precio del día", note: "El de adorno grande. Tiene promoción de Navidad hasta el 24 de diciembre; el precio vigente está en /ofertas." },
          { label: "Peluche orejón niño o niña", price: 45000, note: "Orejas largas para agarrar; es el que más se regala al nacer." },
          { label: "Cojín cuadrado 35 cm", price: 25000, note: "Para la cuna o el sofá; se puede personalizar con foto o nombre." },
        ]}
        pricesNote="Precios de la web en pesos colombianos; desde Venezuela o desde otro país se muestran en dólares. El envío se cotiza según la ciudad."
        galleryTitle="Peluches de la fábrica"
        gallery={[
          { src: "/images/peluches/11.webp", alt: "Peluche suave mediano", caption: "Suave y lavable" },
          { src: "/images/peluches/13.webp", alt: "Peluche de la fábrica", caption: "Hecho en la fábrica" },
          { src: "/images/cojines/1.webp", alt: "Cojín cuadrado", caption: "Cojín de 35 cm" },
        ]}
        steps={[
          { title: "Eliges tamaño", text: "40 cm para uso, 60 cm o 1 metro para la habitación." },
          { title: "Decides el nombre", text: "En el peluche o en la tarjeta, sin costo aparte." },
          { title: "Se arma", text: "Con papel y moño, listo para regalar." },
          { title: "Se despacha", text: "Con guía para seguir el paquete hasta la entrega." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles."
        shippingDetail="El envío se cotiza según la ciudad y se suma al total. Si es para una fecha exacta, dinos la fecha y te confirmamos si alcanza."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Peluches", href: "/peluches" }, { label: "Peluches para bebés" }]}
        waMessage="Hola, quiero un peluche para un bebé. ¿Me ayudan a elegir el tamaño?"
      />
    </>
  )
}

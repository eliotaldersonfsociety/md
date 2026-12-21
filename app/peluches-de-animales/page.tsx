import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches de animales: gato, perro, conejo, jirafa y más" },
  description:
    "Peluches de animales hechos en la fábrica: gato, perro, conejo, jirafa, dragón, vaca, oveja y oso. Precios desde 45.000 COP, en 40 cm, 60 cm y 1 metro, con arreglo disponible.",
  keywords: [
    "peluches de animales",
    "peluche de gato",
    "peluche de perro",
    "peluche de conejo",
    "peluche de jirafa",
    "peluche de dragon",
    "peluche de oso",
    "peluche de vaca",
    "peluches de animales colombia",
    "peluches de animales venezuela",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: {
    canonical: "/peluches-de-animales",
    languages: { "es-co": "/peluches-de-animales", "es-ve": "/peluches-de-animales?country=ve", "x-default": "/peluches-de-animales" },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-de-animales`,
    siteName: "Fábrica de Peluches",
    title: "Peluches de animales: gato, perro, conejo, jirafa y más",
    description: "Gato, perro, conejo, jirafa, dragón, vaca, oveja y oso, hechos en la fábrica. Desde 45.000 COP.",
    images: [{ url: `${SITE}/images/peluches/2.webp`, width: 900, height: 900, alt: "Peluches de animales de la fábrica" }],
  },
  twitter: { card: "summary_large_image", title: "Peluches de animales: gato, perro, conejo, jirafa y más", description: "Ocho animales distintos, desde 45.000 COP.", images: [`${SITE}/images/peluches/2.webp`] },
}

const faq = [
  { q: "¿Qué animales tienen?", a: "Ocho: gato (Milo), perro (Max), conejo (Dodo), jirafa (Gino y Jira), dragón (Drako y Drini), vaca (Mura), oveja (Nube y Kimi), toro (Roco) y oso (Sam y Mia). Además están los orejones, que son conejo y perro con orejas largas, en versión niño y niña." },
  { q: "¿Cuánto cuesta un peluche de animal?", a: "Casi todos los de 40 cm cuestan 45.000 pesos. El conejo Dodo está en 48.000, la mona Lala en 55.000 y el mono Bubu en 68.000, porque llevan más trabajo de armado. Los tres tamaños tienen su precio en la tabla." },
  { q: "¿Se puede en tamaño grande?", a: "Sí. Cada modelo se hace en 40 cm, 60 cm y 1 metro. El de un metro es el que más se regala y ahora tiene promoción de Navidad; el precio del día está en /ofertas." },
  { q: "¿Vienen armados como regalo?", a: "Se puede pedir el peluche suelto o como arreglo, con papel y moño. El arreglo va desde 32.000 según el modelo, y también se le puede poner globo." },
  { q: "¿Se puede personalizar?", a: "Sí. El nombre va en el peluche o en una tarjeta sin costo, y un diseño propio con foto se cotiza aparte, con la imagen a la vista." },
  { q: "¿Cómo se envía?", a: "En Colombia por Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela por MRW, Zoom o Tealca, entre 5 y 10 días hábiles." },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluches de animales",
      description: "Peluches de gato, perro, conejo, jirafa, dragón, vaca, oveja, toro y oso, en 40 cm, 60 cm y 1 metro.",
      image: [`${SITE}/images/peluches/2.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: { "@type": "Offer", priceCurrency: "COP", price: "45000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-de-animales` },
    },
    { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: "Peluches", item: `${SITE}/peluches` },
        { "@type": "ListItem", position: 3, name: "Peluches de animales", item: `${SITE}/peluches-de-animales` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches de animales: los ocho que hacemos, con su precio"
        kicker="Gato, perro, conejo, jirafa, dragón y más"
        intro="No vendemos «peluches» en abstracto: vendemos un gato, un perro, un conejo, una jirafa, un dragón. Aquí están los animales que salen de la fábrica, cada uno con su nombre y su precio, para que elijas por lo que le gusta a la persona y no por lo que hay. Todos se hacen en 40 cm, 60 cm y 1 metro."
        hero={{ src: "/images/peluches/2.webp", alt: "Peluches de animales de la fábrica" }}
        highlights={[
          { icon: "gift", title: "Ocho animales", text: "Gato, perro, conejo, jirafa, dragón, vaca, oveja, toro y oso." },
          { icon: "ruler", title: "Tres tamaños", text: "40 cm, 60 cm y 1 metro para cada modelo." },
          { icon: "check", title: "Con nombre", text: "El nombre va en el peluche o en la tarjeta, sin costo." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Los modelos, con precio en 40 cm"
        prices={[
          { label: "Gato Milo", price: 45000, note: "El más pedido para regalar a quien tiene gato." },
          { label: "Perro Max", price: 45000, note: "También está en orejón niño y orejón niña." },
          { label: "Conejo Dodo", price: 48000, note: "Orejas largas y patas grandes." },
          { label: "Jirafa Gino y Jira", price: 45000, note: "Dos versiones, cuello largo y manchas distintas." },
          { label: "Dragón Drako y Drini", price: 45000, note: "Alas y cola; el favorito de los niños." },
          { label: "Vaca Mura · Oveja Nube y Kimi · Toro Roco", price: 45000, note: "Los de granja, para los más chiquitos." },
          { label: "Oso Sam y osa Mia", price: 45000, note: "El clásico de siempre." },
          { label: "Mona Lala", price: 55000, note: "Lleva más trabajo de armado." },
          { label: "Mono Bubu", price: 68000, note: "El modelo más grande de la familia." },
          { label: "Peluche de 60 cm o 1 metro", price: "Se cotiza por modelo", note: "El de 1 metro tiene la promoción de Navidad vigente en /ofertas." },
        ]}
        pricesNote="Precios de la web en pesos colombianos; desde Venezuela o desde otro país se muestran en dólares. El envío se cotiza según la ciudad."
        galleryTitle="Animales de la fábrica"
        gallery={[
          { src: "/images/peluches/2.webp", alt: "Peluche de animal", caption: "Modelos de la fábrica" },
          { src: "/images/peluches/11.webp", alt: "Peluche mediano", caption: "40 cm" },
          { src: "/images/peluches/18.webp", alt: "Peluche grande", caption: "60 cm" },
        ]}
        steps={[
          { title: "Eliges el animal", text: "El que le guste a la persona: gato, perro, dragón, jirafa." },
          { title: "Eliges tamaño", text: "40 cm, 60 cm o 1 metro." },
          { title: "Se arma", text: "Suelto o como arreglo con papel y moño." },
          { title: "Se despacha", text: "Con guía para seguir el paquete." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles."
        shippingDetail="El envío se cotiza según la ciudad y se suma al total. El de 1 metro viaja como bulto propio."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Peluches", href: "/peluches" }, { label: "Peluches de animales" }]}
        waMessage="Hola, quiero un peluche de animal. ¿Me muestran los modelos y precios?"
      />
    </>
  )
}

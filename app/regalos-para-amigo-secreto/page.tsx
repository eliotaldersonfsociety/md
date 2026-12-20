import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Regalos para amigo secreto: 5 opciones con precio" },
  description:
    "Regalos para amigo secreto con peluche desde 20.000 COP: llavero 20.000, cojín 25.000, lata con peluche 30.000 y peluche de 40 cm 45.000. Arreglo gratis y envío a Colombia y Venezuela.",
  keywords: [
    "regalos para amigo secreto",
    "amigo secreto con peluche",
    "regalo para amigo secreto economico",
    "amigo secreto colombia",
    "regalos de amigo secreto originales",
    "detalle para amigo secreto",
    "amigo secreto oficina",
    "regalos hasta 30000",
    "regalo con peluche barato",
    "amigo secreto navidad",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: {
    canonical: "/regalos-para-amigo-secreto",
    languages: { "es-co": "/regalos-para-amigo-secreto", "es-ve": "/regalos-para-amigo-secreto?country=ve", "x-default": "/regalos-para-amigo-secreto" },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/regalos-para-amigo-secreto`,
    siteName: "Fábrica de Peluches",
    title: "Regalos para amigo secreto: 5 opciones con precio",
    description: "Llavero, cojín, lata con peluche y peluche de 40 cm: regalos armados para amigo secreto desde 20.000 COP.",
    images: [{ url: `${SITE}/images/lata/1.webp`, width: 900, height: 900, alt: "Lata con peluche para amigo secreto" }],
  },
  twitter: { card: "summary_large_image", title: "Regalos para amigo secreto: 5 opciones con precio", description: "Regalos armados para amigo secreto desde 20.000 COP.", images: [`${SITE}/images/lata/1.webp`] },
}

const faq = [
  { q: "¿Cuánto cuesta un buen regalo de amigo secreto?", a: "Depende del tope que pongan. Aquí hay desde 20.000 (llavero de peluche) y 25.000 (cojín cuadrado) hasta 30.000 (lata con peluche dentro) y 45.000 (peluche de 40 cm). Todos van armados, así que se ven más caros de lo que cuestan." },
  { q: "¿Qué es lo que más se pide para amigo secreto?", a: "La lata con peluche de 30 cm y el cojín. La lata trae sorpresa: se abre y aparece el peluche. El cojín se usa después, y si es personalizado con una foto o un nombre se vuelve el regalo que todos quieren." },
  { q: "¿Se puede pedir para un grupo grande?", a: "Sí. Para varias unidades iguales se aplica el precio al mayor, 20 % menos que el de la web. Dinos cuántas personas son y te armamos el total." },
  { q: "¿El arreglo cuesta aparte?", a: "No. La lata, el cojín y el peluche van armados con papel y moño, y la lata lleva tarjeta, sin costo extra." },
  { q: "¿Alcanza a llegar para la fecha del amigo secreto?", a: "En Colombia el envío toma de 2 a 5 días hábiles según la ciudad (Cúcuta 2 a 3) y en Venezuela de 5 a 10. Si la fecha está cerca, escríbenos y te decimos qué alcanza." },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Regalo para amigo secreto con peluche",
      description: "Llavero, cojín, lata con peluche y peluche de 40 cm: regalos armados para amigo secreto desde 20.000 COP.",
      image: [`${SITE}/images/lata/1.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: { "@type": "Offer", priceCurrency: "COP", price: "20000", availability: "https://schema.org/InStock", url: `${SITE}/regalos-para-amigo-secreto` },
    },
    { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: "Regalos", item: `${SITE}/regalos` },
        { "@type": "ListItem", position: 3, name: "Regalos para amigo secreto", item: `${SITE}/regalos-para-amigo-secreto` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Regalos para amigo secreto: cinco opciones con precio, del más barato al más grande"
        kicker="Desde 20.000 COP"
        intro="El amigo secreto se resuelve rápido cuando el regalo ya viene armado. Aquí están las cinco cosas que más se piden, con el precio a la vista y sin tener que preguntar: desde el llavero de 20.000 hasta el peluche de 40 cm. Todos salen con papel y moño, y la lata trae tarjeta para escribir el mensaje."
        hero={{ src: "/images/lata/1.webp", alt: "Lata con peluche lista para amigo secreto" }}
        highlights={[
          { icon: "gift", title: "Ya viene armado", text: "Con papel, moño y tarjeta. No hay que envolver nada." },
          { icon: "package", title: "Con sorpresa", text: "La lata se abre y aparece el peluche de 30 cm adentro." },
          { icon: "check", title: "Al mayor para grupos", text: "Varias unidades iguales: 20 % menos que el precio de la web." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Las cinco opciones, con precio"
        prices={[
          { label: "Llavero de peluche surtido", price: 20000, note: "El más económico. Sirve si el tope es bajo." },
          { label: "Cojín cuadrado 35 cm", price: 25000, note: "Se usa todos los días; se puede personalizar con foto o nombre." },
          { label: "Lata con peluche de 30 cm", price: 30000, note: "Trae tarjeta y sorpresa: se abre y aparece el peluche." },
          { label: "Arreglo de peluche armado", price: "Desde 32.000", note: "Peluche con papel y moño, listo para entregar." },
          { label: "Peluche de 40 cm", price: 45000, note: "El regalo grande, para cuando el tope da para más." },
          { label: "Al mayor (varias unidades)", price: "20 % menos", note: "Para grupos: dinos cuántas personas y te confirmamos el total." },
        ]}
        pricesNote="Precios de la web en pesos colombianos; desde Venezuela o desde otro país se muestran en dólares. El envío se cotiza según la ciudad y se suma al confirmar el pedido."
        galleryTitle="Lo que más se regala"
        gallery={[
          { src: "/images/lata/1.webp", alt: "Lata con peluche", caption: "Lata con peluche de 30 cm" },
          { src: "/images/lata/5.webp", alt: "Lata armada con moño", caption: "Armada con papel y moño" },
          { src: "/images/cojines/1.webp", alt: "Cojín cuadrado", caption: "Cojín de 35 cm" },
        ]}
        steps={[
          { title: "Eliges el tope", text: "Mira la lista y escoge la opción que quepa en el presupuesto del grupo." },
          { title: "Nos dices el mensaje", text: "Para la tarjeta: el nombre y la frase." },
          { title: "Se arma", text: "Sale con papel y moño, listo para entregar." },
          { title: "Se despacha", text: "Te pasamos la guía de la transportadora." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles."
        shippingDetail="Si el amigo secreto es en una fecha fija, dinos la fecha al escribir y te confirmamos si alcanza a llegar."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Regalos", href: "/regalos" }, { label: "Regalos para amigo secreto" }]}
        waMessage="Hola, quiero regalos para amigo secreto. ¿Me ayudan con las opciones y el precio por cantidad?"
      />
    </>
  )
}

import type { Metadata } from "next"
import CityLanding from "@/components/city-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches a Domicilio en Rubio, Táchira" },
  description:
    "Peluches a domicilio en Rubio con pago contra entrega. 40 cm 45.000 COP, 60 cm 65.000 COP y 1 metro 115.000 COP. Más de 60 modelos y entrega por MRW o Zoom.",
  keywords: [
    "peluches a domicilio rubio",
    "peluches rubio tachira",
    "comprar peluches rubio",
    "peluches grandes rubio",
    "peluches 1 metro tachira",
    "tienda de peluches rubio",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/peluches-a-domicilio-rubio" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-a-domicilio-rubio`,
    siteName: "Fábrica de Peluches",
    title: "Peluches a Domicilio en Rubio, Táchira",
    description: "Peluche suelto, sin globo, con pago contra entrega en Táchira. Desde 45.000 COP.",
    images: [{ url: `${SITE}/images/arreglos/peluches/1.webp`, width: 900, height: 1200, alt: "Peluche Milo Gato de la fábrica" }],
  },
}

const faq = [
  {
    q: "¿Qué diferencia hay con el arreglo?",
    a: "El arreglo lleva globo, papel, moño y cinta, y cuesta 10.000 pesos más. Aquí es el peluche solo, con su etiqueta, para quien prefiere envolverlo o entregarlo así.",
  },
  {
    q: "¿Cuánto cuesta un peluche en Rubio?",
    a: "45.000 pesos el de 40 cm, 65.000 el de 60 cm y 115.000 el de 1 metro. Desde Venezuela el precio se ve en dólares.",
  },
  {
    q: "¿Se puede pagar contra entrega?",
    a: "Sí, en Rubio y en todo Táchira. Pagas cuando recibes el peluche.",
  },
  {
    q: "¿Cómo llega a mi casa?",
    a: "Por MRW o Zoom, con el envío cotizado según la zona. Si estás en Rubio, también se puede coordinar el retiro en la sucursal.",
  },
  {
    q: "¿Los peluches son de marca licenciada?",
    a: "No. Son diseños de la fábrica: no son de marca licenciada y no se venden en otras tiendas.",
  },
  {
    q: "¿Se pueden lavar?",
    a: "Sí, a máquina en ciclo suave y dentro de una funda. Se secan a la sombra, sin secadora caliente.",
  },
  {
    q: "¿Venden peluches sin relleno?",
    a: "Sí, para quien los rellena o los vende así. Se piden al por mayor y tienen su propio precio en el catálogo.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluche a domicilio en Rubio",
      description: "Peluches de 40 cm, 60 cm y 1 metro, con entrega en Rubio y el resto de Táchira y pago contra entrega.",
      image: [`${SITE}/images/arreglos/peluches/1.webp`, `${SITE}/images/arreglos/peluches/22.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: [
        { "@type": "Offer", name: "Peluche 40 cm", priceCurrency: "COP", price: "45000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-a-domicilio-rubio` },
        { "@type": "Offer", name: "Peluche 60 cm", priceCurrency: "COP", price: "65000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-a-domicilio-rubio` },
        { "@type": "Offer", name: "Peluche 1 metro", priceCurrency: "COP", price: "115000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-a-domicilio-rubio` },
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
        whatsappText="Hola, quiero un peluche a domicilio en Rubio. ¿Me muestran los modelos?"
        h1="Peluches a domicilio en Rubio"
        intro="Más de 60 modelos de peluche, de 40 cm, 60 cm y 1 metro, con entrega en Rubio y el resto de Táchira. Peluche solo, sin globo ni arreglo, y con pago contra entrega."
        badge={{ title: "Contra entrega en Táchira", text: "Pagas cuando recibes el peluche. Se despacha por MRW o Zoom, o se retira en la sucursal de Rubio." }}
        prices={[
          { label: "Peluche de 40 cm", cop: 45000 },
          { label: "Peluche de 60 cm", cop: 65000 },
          { label: "Peluche de 1 metro", cop: 115000 },
        ]}
        priceNote="Precio del peluche solo. Si lo quieres con globo, papel y moño, es el arreglo: 10.000 más."
        gallery={[
          { src: "/images/arreglos/peluches/1.webp", alt: "Peluche Milo Gato de 40 cm" },
          { src: "/images/arreglos/peluches/22.webp", alt: "Peluche Sam el Oso de 1 metro" },
          { src: "/images/arreglos/peluches/12.webp", alt: "Peluche Kimi Oveja de 60 cm" },
        ]}
        bullets={[
          "Más de 60 modelos: gatos, osos, conejos, perros, dragones",
          "Tres tamaños: 40 cm, 60 cm y 1 metro",
          "Tela hipoalergénica, relleno incluido y lavable",
          "Contra entrega en Rubio y todo Táchira",
        ]}
        blocks={[
          { title: "Del taller, no de vitrina", text: "Sale de la fábrica: no es un peluche importado de vitrina con sobreprecio." },
          { title: "Tres tamaños", text: "40 cm para un detalle, 60 cm para regalar y 1 metro para el regalo que se recuerda." },
          { title: "Contra entrega", text: "Pagas al recibir, sin pagar por adelantado." },
          { title: "Sucursal en Rubio", text: "Si prefieres, coordinas y lo retiras en la sucursal." },
        ]}
        steps={[
          "Nos dices qué modelo y qué tamaño quieres (te mandamos fotos de los 60 modelos).",
          "Confirmas la dirección o si prefieres retirar en Rubio.",
          "Se despacha por MRW o Zoom, o se deja listo en la sucursal.",
          "Pagas contra entrega, cuando lo recibes.",
        ]}
        sections={[
          {
            title: "Peluche suelto o con arreglo",
            paragraphs: [
              "Si el regalo va a ir envuelto por tu cuenta, o si es para un niño que lo va a abrazar de una, el peluche suelto es la opción: cuesta 10.000 pesos menos que el arreglo y llega con su etiqueta.",
              "Si quieres entregarlo ya presentado, con globo, papel y moño, pide el arreglo. Se arma en la sucursal de Rubio y también se paga contra entrega.",
            ],
          },
        ]}
        faq={faq}
        links={[
          { href: "/arreglos-peluches-rubio", title: "Arreglos en Rubio", text: "Con globo, papel y moño, armado en la sucursal." },
          { href: "/peluches-al-mayor-rubio", title: "Al por mayor", text: "Para tiendas y revendedores de Táchira." },
          { href: "/peluches", title: "Todos los peluches", text: "Los 60 modelos con precio y medidas." },
          { href: "/ciudad/rubio", title: "Rubio", text: "La tienda de la fábrica en Rubio." },
        ]}
        ctaSecondary={{ href: "/peluches", label: "Ver los modelos" }}
        footnote="Precios del peluche suelto. El arreglo con globo tiene su propia página y su precio."
        breadcrumb={[{ href: "/peluches", label: "Peluches" }]}
        current="Rubio"
      />
    </>
  )
}

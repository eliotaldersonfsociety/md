import type { Metadata } from "next"
import CityLanding from "@/components/city-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches al Mayor en Rubio para Tiendas de Táchira" },
  description:
    "Compra de peluches al mayor en Rubio: 20 % menos que el precio de tienda, catálogo en dólares sin IVA y desde 100 unidades. Sucursal propia y despacho en Táchira por MRW y Zoom.",
  keywords: [
    "peluches al mayor rubio",
    "peluches al por mayor tachira",
    "mayorista de peluches tachira",
    "proveedor de peluches rubio",
    "peluches sin relleno al mayor",
    "peluches para tiendas tachira",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/peluches-al-mayor-rubio" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-al-mayor-rubio`,
    siteName: "Fábrica de Peluches",
    title: "Peluches al Mayor en Rubio para Tiendas de Táchira",
    description: "Precio de fábrica, 20 % menos que la tienda, desde 100 unidades. Sucursal en Rubio.",
    images: [{ url: `${SITE}/images/hero-mayoreo.jpg`, width: 1200, height: 630, alt: "Peluches al por mayor de la fábrica" }],
  },
}

const faq = [
  {
    q: "¿Cuál es el mínimo para comprar al mayor?",
    a: "100 unidades. Se pueden combinar modelos y tamaños en el mismo pedido.",
  },
  {
    q: "¿Cuánto se ahorra frente al precio de tienda?",
    a: "El precio al mayor es el precio de la tienda menos el 20 %. Sobre eso, los peluches sin relleno tienen además su propio descuento por tamaño.",
  },
  {
    q: "¿En qué moneda se paga?",
    a: "El catálogo al mayor va en dólares y los precios se dan sin IVA. Si el cliente pide factura con IVA, se agrega.",
  },
  {
    q: "¿Hay sucursal para ver los peluches antes de comprar?",
    a: "Sí. La fábrica está en Cúcuta y la sucursal en Rubio, estado Táchira. Allí se pueden ver los modelos y coordinar el pedido.",
  },
  {
    q: "¿Cómo se entrega el pedido al mayor en Táchira?",
    a: "Se despacha por MRW o Zoom, con el valor cotizado según la zona y el volumen del pedido.",
  },
  {
    q: "¿Se puede pagar contra entrega en un pedido al mayor?",
    a: "En los pedidos al mayor la forma de pago se acuerda al confirmar, porque el volumen es otro. Escríbenos y lo coordinamos.",
  },
  {
    q: "¿Venden peluches sin relleno?",
    a: "Sí. Es la opción de las tiendas que rellenan o que venden el peluche plano: 100 cm, 60 cm y 40 cm, con precio aparte.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluches al por mayor",
      description: "Peluches de fábrica al por mayor desde 100 unidades, con catálogo en dólares y precios sin IVA. Sucursal en Rubio, Táchira.",
      image: [`${SITE}/images/hero-mayoreo.jpg`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "8",
        offerCount: "60",
        availability: "https://schema.org/InStock",
        url: `${SITE}/peluches-al-mayor-rubio`,
      },
    },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CityLanding
        whatsappText="Hola, tengo una tienda en Táchira y quiero comprar peluches al por mayor. ¿Me pasan el catálogo?"
        h1="Peluches al mayor en Rubio para tiendas de Táchira"
        intro="Compra directa a la fábrica: el precio de tienda menos 20 %, catálogo en dólares sin IVA y desde 100 unidades. Con sucursal en Rubio, el pedido no tiene que cruzar el país para llegar a tu vitrina."
        badge={{ title: "Sucursal en Rubio", text: "La fábrica está en Cúcuta y la sucursal en Rubio: se ven los modelos y se coordina el pedido del lado venezolano." }}
        gallery={[
          { src: "/images/hero-mayoreo.jpg", alt: "Peluches de la fábrica listos para despacho al por mayor" },
          { src: "/images/arreglos/peluches/1.webp", alt: "Peluche Milo Gato, uno de los modelos del catálogo" },
          { src: "/images/arreglos/peluches/22.webp", alt: "Peluche Sam el Oso de 1 metro" },
        ]}
        bullets={[
          "20 % menos que el precio de tienda",
          "Catálogo en dólares, precios sin IVA",
          "Desde 100 unidades, combinando modelos y tamaños",
          "Peluches sin relleno para tiendas que rellenan",
          "Despacho en Táchira por MRW y Zoom",
        ]}
        blocks={[
          { title: "Precio de fábrica", text: "Sin intermediarios: el pedido sale del taller donde se hace el peluche." },
          { title: "Sin relleno también", text: "Para tiendas que rellenan o venden plano, con descuento por tamaño." },
          { title: "Sucursal en Rubio", text: "Se ven los modelos y se coordina la entrega en el estado." },
          { title: "Catálogo en dólares", text: "Precios sin IVA, para comparar y calcular el margen de la tienda." },
        ]}
        steps={[
          "Nos escribes por WhatsApp y te pasamos el catálogo al mayor en dólares.",
          "Escoges modelos, tamaños y cantidades (mínimo 100 unidades).",
          "Acordamos la entrega en Táchira por MRW o Zoom, o la coordinación en la sucursal de Rubio.",
          "Se confirma el pago al cerrar el pedido.",
        ]}
        sections={[
          {
            title: "Por qué comprar en Rubio y no importar",
            paragraphs: [
              "Importar peluches significa esperar el contenedor, pagar el flete y quedarse con un solo modelo para toda la temporada. Comprar en la fábrica es distinto: el catálogo tiene más de 60 modelos, se puede pedir mezcla y el pedido se rearma cuando la tienda se queda sin el que más rota.",
              "Para una tienda de Táchira eso cambia el flujo de caja: no hay que inmovilizar el dinero en un lote enorme de un solo peluche, y el despacho por MRW o Zoom llega en pocos días, no en semanas.",
            ],
          },
        ]}
        faq={faq}
        links={[
          { href: "/ventas-al-mayor", title: "Catálogo al por mayor", text: "Los precios al mayor, sin IVA y en dólares." },
          { href: "/peluches-a-domicilio-rubio", title: "Peluches a domicilio", text: "La venta al detal en Rubio, con contra entrega." },
          { href: "/arreglos-peluches-rubio", title: "Arreglos en Rubio", text: "Peluche con globo, papel y moño, armado en la sucursal." },
          { href: "/ciudad/rubio", title: "Rubio", text: "La tienda de la fábrica en Rubio." },
        ]}
        ctaSecondary={{ href: "/ventas-al-mayor", label: "Ver el catálogo al mayor" }}
        footnote="El precio al mayor es el precio de tienda menos 20 %. En pedidos al mayor la forma de pago se acuerda al confirmar el pedido."
        breadcrumb={[{ href: "/ventas-al-mayor", label: "Ventas al mayor" }]}
        current="Rubio"
      />
    </>
  )
}

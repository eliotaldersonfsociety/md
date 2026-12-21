import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

export const metadata: Metadata = {
  title: { absolute: "Peluches para floristerías: al mayor y sin relleno" },
  description:
    "Peluches al mayor para floristerías: 20 % menos que el precio de tienda, catálogo en dólares sin IVA y versión sin relleno que pesa menos. Desde 100 unidades, con envío a Colombia y Venezuela.",
  keywords: [
    "peluches para floristerias",
    "peluches al mayor para floristerias",
    "proveedor de peluches para floristerias",
    "peluches para arreglos florales",
    "peluches sin relleno al mayor",
    "peluches mayoristas colombia",
    "peluches mayoristas venezuela",
    "comprar peluches para mi floristeria",
    "peluches para ramos",
    "peluches al por mayor para tiendas",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: {
    canonical: "/peluches-para-floristerias",
    languages: { "es-co": "/peluches-para-floristerias", "es-ve": "/peluches-para-floristerias?country=ve", "x-default": "/peluches-para-floristerias" },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-para-floristerias`,
    siteName: "Fábrica de Peluches",
    title: "Peluches para floristerías: al mayor y sin relleno",
    description: "Precio al mayor para floristerías, catálogo en dólares sin IVA y versión sin relleno.",
    images: [{ url: `${SITE}/images/peluches/arreglos/1.webp`, width: 900, height: 900, alt: "Peluche para arreglo floral" }],
  },
  twitter: { card: "summary_large_image", title: "Peluches para floristerías: al mayor y sin relleno", description: "20 % menos que el precio de tienda y versión sin relleno.", images: [`${SITE}/images/peluches/arreglos/1.webp`] },
}

const faq = [
  { q: "¿Cuál es el precio para floristerías?", a: "El precio al mayor: 20 % menos que el de la web. En 40 cm queda en 36.000, en 60 cm en 52.000 y en 1 metro en 92.000. El catálogo en dólares va sin IVA, para Venezuela y exportación." },
  { q: "¿Cuál es el mínimo?", a: "Se trabaja desde 100 unidades. Si tu floristería es pequeña y quieres empezar con menos, escríbenos y lo revisamos según el modelo y la temporada." },
  { q: "¿Qué es el peluche sin relleno y por qué conviene?", a: "Es el mismo peluche cosido y terminado, sin el relleno adentro. Cuesta menos, pesa mucho menos y ocupa la mitad, que es lo que importa cuando metes varios peluches en un arreglo o los transportas. Se rellena donde lo vayas a usar." },
  { q: "¿Sirven para arreglos con flores?", a: "Sí. Los de 40 cm son los que mejor caben en un arreglo o un ramo, y los de 60 cm y 1 metro se usan como pieza principal al lado de las flores. Los colores y modelos se pueden combinar por temporada." },
  { q: "¿Cómo se paga y cómo se envía?", a: "El pedido se cierra por WhatsApp con la persona que atiende: se confirman modelos, cantidades y el valor del envío. En Colombia se despacha por Interrapidísimo y Servientrega (2 a 5 días hábiles según la ciudad); en Venezuela por MRW, Zoom o Tealca (5 a 10 días hábiles)." },
  { q: "¿Hay precios distintos por volumen?", a: "El precio al mayor es el mismo por unidad; lo que cambia es el flete, que se cotiza por volumen del pedido. Si vas a repetir todos los meses, dínoslo y lo tenemos en cuenta al cotizar." },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluches al mayor para floristerías",
      description: "Peluches al mayor para floristerías y tiendas de regalo, con versión sin relleno y catálogo en dólares sin IVA.",
      image: [`${SITE}/images/peluches/arreglos/1.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: { "@type": "Offer", priceCurrency: "COP", price: "36000", availability: "https://schema.org/InStock", url: `${SITE}/peluches-para-floristerias` },
    },
    { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE },
        { "@type": "ListItem", position: 2, name: "Ventas al mayor", item: `${SITE}/ventas-al-mayor` },
        { "@type": "ListItem", position: 3, name: "Peluches para floristerías", item: `${SITE}/peluches-para-floristerias` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches para floristerías: al mayor, sin relleno y con catálogo en dólares"
        kicker="20 % menos que el precio de tienda"
        intro="Si tienes floristería o tienda de regalos, el peluche es lo que sube el ticket del arreglo. Aquí lo compras directo de la fábrica, al mayor, con la opción sin relleno para que pese menos y ocupe menos, y con catálogo en dólares sin IVA si estás en Venezuela. Los precios de abajo son los que pagas tú, no los de la web."
        hero={{ src: "/images/peluches/arreglos/1.webp", alt: "Peluche para arreglo de floristería" }}
        highlights={[
          { icon: "package", title: "Sin relleno", text: "Mismo peluche, más barato y mucho más liviano para transportar." },
          { icon: "check", title: "Precio al mayor", text: "20 % menos que el precio de tienda, desde 100 unidades." },
          { icon: "gift", title: "Catálogo en dólares", text: "Sin IVA, para Venezuela y exportación." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Precio al mayor, por tamaño"
        prices={[
          { label: "Peluche 40 cm", price: 36000, note: "El que cabe en un arreglo o un ramo. Precio de tienda 45.000." },
          { label: "Peluche 60 cm", price: 52000, note: "Pieza principal al lado de las flores. Precio de tienda 65.000." },
          { label: "Peluche 1 metro", price: 92000, note: "Para arreglos grandes. Precio de tienda 115.000." },
          { label: "Versión sin relleno", price: "Se cotiza", note: "3.000, 5.000 u 8.000 menos que la misma medida con relleno, y pesa mucho menos." },
          { label: "Catálogo en dólares", price: "US$8,00 / US$12,50 / US$19,50", note: "40 cm, 60 cm y 1 metro. Precios sin IVA." },
        ]}
        pricesNote="Precios al mayor para compra desde 100 unidades. El flete se cotiza por volumen del pedido y se suma al total."
        galleryTitle="Peluches para armar"
        gallery={[
          { src: "/images/peluches/arreglos/1.webp", alt: "Peluche armado", caption: "Listo para el arreglo" },
          { src: "/images/peluches/2.webp", alt: "Peluche de la fábrica", caption: "Modelos de catálogo" },
          { src: "/images/peluches/11.webp", alt: "Peluche mediano", caption: "40 cm" },
        ]}
        steps={[
          { title: "Pides el catálogo", text: "Te lo mandamos con modelos, tamaños y precios al mayor." },
          { title: "Armas el pedido", text: "Cantidades por modelo y si los quieres con o sin relleno." },
          { title: "Cotizamos el flete", text: "Según volumen y ciudad, antes de pagar." },
          { title: "Se despacha", text: "Con guía para seguirlo hasta la entrega." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles."
        shippingDetail="Para pedidos al mayor el flete se cotiza por volumen. Los peluches sin relleno ocupan mucho menos y abaratan el transporte."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Ventas al mayor", href: "/ventas-al-mayor" }, { label: "Peluches para floristerías" }]}
        waMessage="Hola, tengo una floristería y quiero el catálogo de peluches al mayor."
      />
    </>
  )
}

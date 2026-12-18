import type { Metadata } from "next"
import IntentLanding from "@/components/intent-landing"
import { oneMeterPriceCop, PROMO_END_LABEL } from "@/lib/promo-24-diciembre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

// El precio del metro depende de la promo vigente: se calcula en cada visita.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: { absolute: "Peluches para Baby Shower: por Unidad y para Centros de Mesa" },
  description:
    "Peluches para baby shower por unidad: 40 cm 45.000 COP y 60 cm 65.000, y el metro al precio del día. Sin relleno más económico y precio al mayor (20 % menos) para varias unidades. Envío a Colombia y Venezuela.",
  keywords: [
    "peluches para baby shower",
    "peluches para baby shower por unidad",
    "centros de mesa baby shower peluche",
    "peluches para baby shower precio",
    "peluches para baby shower colombia",
    "peluches para baby shower venezuela",
    "recuerdos baby shower peluche",
    "peluches pequeños para baby shower",
    "peluches sin relleno",
    "peluches al mayor baby shower",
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
    canonical: "/peluches-para-baby-shower",
    languages: {
      "es-co": "/peluches-para-baby-shower",
      "es-ve": "/peluches-para-baby-shower?country=ve",
      "x-default": "/peluches-para-baby-shower",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/peluches-para-baby-shower`,
    siteName: "Fábrica de Peluches",
    title: "Peluches para Baby Shower: por Unidad y para Centros de Mesa",
    description: "Precios por unidad, sin relleno más económico y 20 % menos al mayor para varias unidades.",
    images: [{ url: `${SITE}/images/peluches/arreglos/1.webp`, width: 900, height: 900, alt: "Peluches para baby shower" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches para Baby Shower: por Unidad y para Centros de Mesa",
    description: "Precios por unidad, sin relleno más económico y 20 % menos al mayor. Envío a Colombia y Venezuela.",
    images: [`${SITE}/images/peluches/arreglos/1.webp`],
  },
}

const formatCop = (v: number) => v.toLocaleString("es-CO") + " COP"

function buildFaq(metro: number, promoActiva: boolean): { q: string; a: string }[] {
  return [
  {
    q: "¿Cuánto cuesta un peluche para baby shower?",
    a: `Por unidad: 40 cm 45.000 COP, 60 cm 65.000 y 1 metro ${formatCop(metro)}${promoActiva ? " mientras dure la promoción de Navidad" : ""}. Si necesitas varias unidades iguales se aplica el precio al mayor, que es 20 % menos.`,
  },
  {
    q: "¿Qué es el peluche sin relleno y por qué sale más barato?",
    a: "Es el mismo peluche, cosido y listo, pero sin el relleno adentro. Cuesta menos (3.000 menos en 40 cm, 5.000 en 60 cm y 8.000 menos que el precio normal del metro), pesa menos para transportar y lo rellenas en casa si quieres. Muchos lo eligen para centros de mesa y recuerdos.",
  },
  {
    q: "¿Cuántos peluches necesito para los centros de mesa?",
    a: "Depende de cuántas mesas tengas. Lo normal es uno por mesa como pieza central y los pequeños como recuerdo para cada invitada. Dinos cuántas mesas y cuántas invitadas y te armamos la cuenta con el precio al mayor.",
  },
  {
    q: "¿Se pueden personalizar con el nombre del bebé?",
    a: "Sí. El nombre va en la tarjeta y también se puede poner en el peluche. El cojín o el cervical con diseño propio se cotiza aparte, con la imagen a la vista.",
  },
  {
    q: "¿Alcanza a llegar para la fecha del baby shower?",
    a: "En Colombia el envío toma de 2 a 5 días hábiles y en Venezuela de 5 a 10 según la transportadora. La producción de los personalizados suma de 3 a 5 días hábiles. Con dos semanas de margen va tranquilo.",
  },
  {
    q: "¿Se pueden pedir todos iguales o combinados?",
    a: "Las dos cosas. Para recuerdos se piden iguales; para centros de mesa se combinan tamaños y animales. Si son muchos, el pedido entra como al mayor.",
  },
  ]
}

function buildJsonLd(faq: { q: string; a: string }[]) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Peluches para baby shower",
      description:
        "Peluches de 40 cm, 60 cm y 1 metro para baby shower, centros de mesa y recuerdos. Disponibles sin relleno y con precio al mayor para varias unidades.",
      image: [`${SITE}/images/peluches/arreglos/1.webp`, `${SITE}/images/peluches/arreglos/5.webp`],
      brand: { "@type": "Brand", name: "Fábrica de Peluches" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: "45000",
        availability: "https://schema.org/InStock",
        url: `${SITE}/peluches-para-baby-shower`,
        description: "Precio por unidad del peluche de 40 cm; 20 % menos al mayor.",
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
        { "@type": "ListItem", position: 2, name: "Baby shower", item: `${SITE}/baby-shower` },
        { "@type": "ListItem", position: 3, name: "Peluches para baby shower", item: `${SITE}/peluches-para-baby-shower` },
      ],
    },
  ],
  }
}

export default function Page() {
  const metro = oneMeterPriceCop()
  const metroNormal = 115000
  const promoActiva = metro !== metroNormal
  const faq = buildFaq(metro, promoActiva)
  const jsonLd = buildJsonLd(faq)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IntentLanding
        h1="Peluches para baby shower: por unidad, para centros de mesa y al mayor"
        kicker="Precio por unidad, sin relleno y al mayor"
        intro="Si estás armando un baby shower, aquí ves el precio de cada peluche sin tener que preguntar por WhatsApp: 40 cm, 60 cm y 1 metro. Para varias unidades hay precio al mayor, y si los quieres sin relleno cuestan menos y pesan menos para llevarlos al salón. También se personalizan con el nombre del bebé."
        hero={{ src: "/images/peluches/arreglos/1.webp", alt: "Peluches armados para baby shower" }}
        highlights={[
          { icon: "package", title: "Por unidad", text: "Desde 45.000 COP el de 40 cm. Sin mínimos para el detalle de una mesa." },
          { icon: "check", title: "Al mayor", text: "Varias unidades iguales: 20 % menos que el precio de la web." },
          { icon: "gift", title: "Sin relleno", text: "3.000, 5.000 u 8.000 menos según el tamaño, y pesa menos para transportar." },
          { icon: "truck", title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
        ]}
        pricesTitle="Precio por unidad"
        prices={[
          { label: "Peluche 40 cm", price: 45000, note: "El tamaño que más se usa como recuerdo y para centros de mesa." },
          { label: "Peluche 60 cm", price: 65000 },
          { label: "Peluche 1 metro", price: metro, note: promoActiva ? `La pieza grande de la mesa principal. En promoción hasta el ${PROMO_END_LABEL}; después vuelve a ${formatCop(metroNormal)}.` : "La pieza grande de la mesa principal." },
          { label: "Peluche 40 cm sin relleno", price: 42000, note: "Mismo peluche, sin relleno: 3.000 menos." },
          { label: "Peluche 60 cm sin relleno", price: 60000, note: "5.000 menos que con relleno." },
          { label: "Peluche 1 metro sin relleno", price: 107000, note: "8.000 menos que el precio normal con relleno. No entra en la promo del metro." },
          { label: "Al mayor (varias unidades)", price: "20 % menos", note: "40 cm 36.000 · 60 cm 52.000. El metro al mayor te lo confirmamos con la promo vigente, para no cotizarte un valor que cambie el 25." },
        ]}
        pricesNote="Precios de la web en pesos colombianos. Desde Venezuela o desde otro país se muestran en dólares. El envío se cotiza según la ciudad y se suma al confirmar el pedido."
        galleryTitle="Peluches de la fábrica"
        gallery={[
          { src: "/images/peluches/arreglos/1.webp", alt: "Peluche armado como regalo", caption: "Armado para regalar" },
          { src: "/images/peluches/arreglos/5.webp", alt: "Peluche con moño y papel", caption: "Con moño y papel" },
          { src: "/images/peluches/arreglos/9.webp", alt: "Arreglo de peluche", caption: "Arreglos para mesa" },
        ]}
        steps={[
          { title: "Cuentas las mesas", text: "Un peluche por mesa como pieza central y los pequeños como recuerdo." },
          { title: "Eliges tamaños", text: "Se pueden combinar: grande en la mesa principal y de 40 cm en las demás." },
          { title: "Te pasamos el total", text: "Con la cantidad, aplicamos el precio al mayor y te decimos el envío." },
          { title: "Se despacha", text: "Sale de la fábrica con guía para que llegue antes del día del evento." },
        ]}
        shippingText="En Colombia, Interrapidísimo y Servientrega: 2 a 3 días hábiles a Cúcuta y 3 a 5 al resto del país. En Venezuela, MRW, Zoom o Tealca, entre 5 y 10 días hábiles según la transportadora."
        shippingDetail="Para pedidos grandes el envío se cotiza por volumen; te lo decimos antes de pagar. Los peluches sin relleno ocupan menos y abaratan el transporte."
        faq={faq}
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Baby shower", href: "/baby-shower" }, { label: "Peluches para baby shower" }]}
        waMessage="Hola, estoy armando un baby shower y quiero cotizar peluches por cantidad."
      />
    </>
  )
}

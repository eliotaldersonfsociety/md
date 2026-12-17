import type { Metadata } from "next"
import Regalos24Diciembre from "./regalos-24-diciembre"
import { PROMO_ENDS_AT_ISO, oneMeterPriceCop, promoActive } from "@/lib/promo-24-diciembre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

// Se renderiza en cada visita para que la promo se apague sola a su hora.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: { absolute: "Qué regalar el 24 de diciembre: peluches para niño y niña" },
  description:
    "Peluches de 1 metro en promoción a 80.000 COP hasta el 24 de diciembre, para niño y para niña. Entrega en Colombia y Venezuela, con pago contra entrega en Táchira.",
  keywords: [
    "que regalar el 24 de diciembre",
    "regalos de navidad para niños",
    "regalos de navidad para niñas",
    "peluches de navidad",
    "peluche 1 metro promocion",
    "regalos 24 diciembre venezuela",
    "regalos 24 diciembre colombia",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/regalos-24-diciembre" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/regalos-24-diciembre`,
    siteName: "Fábrica de Peluches",
    title: "Qué regalar el 24 de diciembre: peluches para niño y niña",
    description: "Peluches de 1 metro a 80.000 COP hasta el 24 de diciembre. Para niño y para niña, con entrega en Colombia y Venezuela.",
    images: [{ url: `${SITE}/images/peluches/11.webp`, width: 900, height: 1200, alt: "Peluche de la fábrica en tonos azules" }],
  },
}

export default function Page() {
  const now = new Date()
  const active = promoActive(now)
  const priceCop = oneMeterPriceCop(now)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Peluche de 1 metro",
    description: active
      ? "Peluche de 1 metro en promoción de Navidad a 80.000 COP, hasta el 24 de diciembre."
      : "Peluche de 1 metro de la fábrica, en 40 cm, 60 cm y 1 metro.",
    image: [`${SITE}/images/peluches/11.webp`, `${SITE}/images/arreglos/peluches/21.webp`],
    brand: { "@type": "Brand", name: "Fábrica de Peluches" },
    offers: {
      "@type": "Offer",
      priceCurrency: "COP",
      price: String(priceCop),
      availability: "https://schema.org/InStock",
      url: `${SITE}/regalos-24-diciembre`,
      ...(active
        ? { priceValidUntil: PROMO_ENDS_AT_ISO.slice(0, 10) }
        : {}),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Regalos24Diciembre
        promoActive={active}
        oneMeterCop={priceCop}
        serverNowIso={now.toISOString()}
      />
    </>
  )
}

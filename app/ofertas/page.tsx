import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import PromoCountdown from "@/components/promo-countdown"
import { allProducts } from "@/lib/products-data"
import {
  ONE_METER_REGULAR_COP,
  PROMO_END_LABEL,
  oneMeterPriceCop,
  promoActive,
} from "@/lib/promo-24-diciembre"

const SITE = "https://www.fabricadepeluchesmundodisney.com"

// Se renderiza en cada visita: la oferta del metro se apaga sola con la fecha
// de corte de lib/promo-24-diciembre.ts, sin que nadie tenga que editar la pagina.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: { absolute: "Ofertas de la fábrica: peluches y arreglos" },
  description:
    "Las ofertas vigentes de la fábrica: peluche de 1 metro en promoción, arreglos de floristería desde 55.000 COP y precios al por mayor. Entrega en Colombia y Venezuela.",
  keywords: [
    "ofertas peluches",
    "promocion peluche 1 metro",
    "peluches baratos colombia",
    "arreglos de peluche precios",
    "peluches al por mayor",
    "peluches venezuela precio",
    "fabrica de peluches ofertas",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/ofertas" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: `${SITE}/ofertas`,
    siteName: "Fábrica de Peluches",
    title: "Ofertas de la fábrica: peluches y arreglos",
    description:
      "Peluche de 1 metro en promoción y arreglos de floristería desde 55.000 COP. Entrega en Colombia y Venezuela.",
    images: [
      {
        url: `${SITE}/images/peluches/1.webp`,
        width: 900,
        height: 1200,
        alt: "Peluche de la fábrica en promoción",
      },
    ],
  },
}

const cop = (n: number) => `$ ${n.toLocaleString("es-CO")}`

export default function Page() {
  const now = new Date()
  const active = promoActive(now)
  const metroCop = oneMeterPriceCop(now)

  // La escalera de los arreglos sale del catalogo, no de un texto escrito aqui.
  const arreglo = allProducts.find((p) => p.id === 601)
  const tallasArreglo = (arreglo?.variants || []).map((v) => ({
    label: v.label,
    price: v.price,
  }))

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-14 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Ofertas
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            Ofertas de la fábrica
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Aquí están las ofertas que tenemos abiertas hoy. Los precios son de
            fábrica, sin intermediarios, y se despachan a toda Colombia y
            Venezuela.
          </p>

          {active ? (
            <div className="mt-8 rounded-2xl border border-primary/30 bg-card p-6">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">
                Promoción de Navidad
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-2">
                Peluche de 1 metro a {cop(metroCop)}
              </h2>
              <p className="text-muted-foreground mt-3">
                Antes {cop(ONE_METER_REGULAR_COP)}. Aplica a los peluches de 1
                metro del catálogo; los de 40 cm y 60 cm mantienen su precio.
                Solo hasta el {PROMO_END_LABEL}.
              </p>
              <div className="mt-5">
                <PromoCountdown serverNowIso={now.toISOString()} />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/regalos-24-diciembre"
                  className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Ver los peluches de la promo
                </Link>
                <Link
                  href="/peluches"
                  className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  Todo el catálogo de peluches
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <h2 className="text-2xl font-bold text-foreground">
                Ahora mismo no hay promoción en el peluche de 1 metro
              </h2>
              <p className="text-muted-foreground mt-3">
                La promo de Navidad terminó. El peluche de 1 metro está en{" "}
                {cop(metroCop)} y el resto del catálogo mantiene sus precios de
                fábrica.
              </p>
              <Link
                href="/peluches"
                className="mt-5 inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Ver el catálogo
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Arreglos de floristería
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl">
            El arreglo va armado, con globo, papel y moño. El precio cambia con
            el tamaño del peluche, no con el modelo.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Tamaño del peluche</th>
                  <th className="px-4 py-3 font-semibold">Precio del arreglo</th>
                </tr>
              </thead>
              <tbody>
                {tallasArreglo.map((t) => (
                  <tr key={t.label} className="border-t border-border">
                    <td className="px-4 py-3 text-foreground">{t.label}</td>
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {cop(t.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            href="/floristeria"
            className="mt-5 inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
          >
            Ver todos los arreglos
          </Link>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Envíos y pago
          </h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li>
              En Táchira despachamos con MRW y Zoom, y se puede pagar contra
              entrega.
            </li>
            <li>
              Al resto de Colombia y de Venezuela el envío se cotiza según la
              ciudad y se suma al total del pedido.
            </li>
            <li>
              Los precios de esta página están en pesos colombianos. Si compras
              desde Venezuela, el pedido se cierra en dólares.
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/envios"
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
            >
              Zonas y transportadoras
            </Link>
            <Link
              href="/ventas-al-mayor"
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
            >
              Precios al por mayor
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

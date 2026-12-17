"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import PromoCountdown from "@/components/promo-countdown"
import { ONE_METER_REGULAR_COP } from "@/lib/promo-24-diciembre"
import { Check, MessageCircle, Gift, Truck, Clock } from "lucide-react"
import { PROMO_END_LABEL } from "@/lib/promo-24-diciembre"

const WHATSAPP_NUMBER = "573112814787"

// Fotos reales de la fábrica (sin globo). No se les pone nombre de modelo encima:
// el catálogo tiene más de 60 modelos y cada ficha muestra el suyo.
const ninos = [
  { src: "/images/peluches/13.webp", alt: "Peluche de la fábrica en tonos amarillos", text: "Animales de pie, con ropa cosida y zapatos. Los que aguantan el juego diario." },
  { src: "/images/peluches/19.webp", alt: "Peluche de la fábrica con gorra y overol", text: "Modelos con accesorios: gorra, overol, camisa. Para el niño que juega a vestirlos." },
  { src: "/images/peluches/11.webp", alt: "Peluche de la fábrica con overol azul", text: "Los de 1 metro son los que se ven grandes debajo del árbol la noche del 24." },
]

const ninas = [
  { src: "/images/peluches/2.webp", alt: "Peluche de la fábrica en tonos verdes", text: "Orejas grandes y ojos brillantes: los que más se piden para niña." },
  { src: "/images/peluches/12.webp", alt: "Peluche de la fábrica con vestido y lazo", text: "Con vestido, lazo y zapatos a juego. Se entregan vestidos, no en bolsa." },
  { src: "/images/peluches/18.webp", alt: "Peluche de la fábrica con vestido de rayas", text: "Los de patas gordas son los que se abrazan para dormir toda la noche." },
]

interface Props {
  promoActive: boolean
  oneMeterCop: number
  serverNowIso: string
}

export default function Regalos24Diciembre({ promoActive, oneMeterCop, serverNowIso }: Props) {
  const { isColombia } = useGeolocation()
  const price = (cop: number) => formatPriceCurrency(cop, isColombia)
  const finTexto = PROMO_END_LABEL
  // La promo arranca con lo que dijo el servidor y se apaga sola cuando el
  // contador llega a cero, sin recargar la pagina.
  const [activa, setActiva] = useState(promoActive)
  const [metroCop, setMetroCop] = useState(oneMeterCop)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="container mx-auto px-4 pt-8 pb-6">
          <nav className="text-sm text-muted-foreground mb-4" aria-label="Ruta">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/navidad" className="hover:underline">Navidad</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Regalos para el 24 de diciembre</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight max-w-3xl">
            Qué regalar el 24 de diciembre: peluches para niño y para niña
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            El 24 en Colombia y en Venezuela se abre el regalo a la medianoche, y el que más se repite es el
            peluche: no necesita pilas, no se rompe y se queda en la cama todo el año. Aquí están los modelos
            que más salen de la fábrica, separados por niño y por niña, con precio y con envío a los dos países.
          </p>

          {activa ? (
            <div className="mt-6 rounded-2xl border-2 border-primary bg-primary/5 p-5">
              <p className="text-lg font-bold">Peluche de 1 metro a {price(metroCop)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Promoción de Navidad, solo hasta el {finTexto}. Después vuelve a {price(115000)}. Aplica a los
                peluches de 1 metro; los de 40 cm y 60 cm mantienen su precio.
              </p>
              <div className="mt-3">
                <PromoCountdown
                  serverNowIso={serverNowIso}
                  onExpire={() => {
                    setActiva(false)
                    setMetroCop(ONE_METER_REGULAR_COP)
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border p-5">
              <p className="text-lg font-bold">Peluche de 1 metro: {price(metroCop)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                La promoción de Navidad ya terminó. El precio de hoy es el de siempre.
              </p>
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Gift, title: "Listo para regalar", text: "Llega armado, con su etiqueta. Si quieres, con globo y moño." },
              { icon: Truck, title: "Colombia y Venezuela", text: "Interrapidísimo y Servientrega en Colombia; MRW y Zoom en Venezuela." },
              { icon: Clock, title: "A tiempo para el 24", text: "Pide con margen: el arreglo se arma cuando se confirma el pago." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border p-4">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-2 font-semibold text-sm">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-6">
          <h2 className="text-2xl font-bold">Para niño</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Animales, con overol o con gorra. Para el niño que juega con el peluche todo el día, el de 60 cm es el
            tamaño que aguanta; para el regalo grande de la noche del 24, el de 1 metro.
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {ninos.map((p) => (
              <article key={p.src} className="overflow-hidden rounded-2xl border">
                <div className="relative aspect-square bg-secondary">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">{p.text}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="font-bold">1 m: {price(metroCop)}</span>
                    <Link href="/peluches" className="underline">Ver modelos</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-6">
          <h2 className="text-2xl font-bold">Para niña</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Orejas grandes, vestido y lazo. Los modelos de niña también vienen en 1 metro, que es el tamaño que más
            se pide cuando el regalo tiene que verse grande debajo del árbol.
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {ninas.map((p) => (
              <article key={p.src} className="overflow-hidden rounded-2xl border">
                <div className="relative aspect-square bg-secondary">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">{p.text}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="font-bold">1 m: {price(metroCop)}</span>
                    <Link href="/peluches" className="underline">Ver modelos</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Cómo se pide para el 24</h2>
          <ol className="mt-4 space-y-3 max-w-2xl">
            {[
              "Escoges el modelo y el tamaño. Si es para el 24, el de 1 metro es el que se ve grande.",
              "Nos escribes por WhatsApp con el nombre del peluche y la ciudad.",
              "Pagas por Nequi o Daviplata en Colombia; en Venezuela en bolívares, dólares o Binance/USDT. En Táchira hay pago contra entrega.",
              "Se despacha el mismo día que se confirma el pago. En Colombia por Interrapidísimo o Servientrega; en Venezuela por MRW o Zoom.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            El envío se cotiza según la ciudad y no va incluido en el precio. Los detalles están en{" "}
            <Link href="/envios" className="underline">envíos</Link>.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero un peluche para regalar el 24 de diciembre. ¿Me ayudan a elegir?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Pedirlo por WhatsApp
            </a>
            <Link href="/peluches-gigantes" className="inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-secondary">
              Ver los de 1 metro
            </Link>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold">Si el regalo tiene que llegar ya presentado</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            El peluche con globo, papel y moño se arma en la fábrica y también se despacha. En Táchira, con pago
            contra entrega.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/arreglos-peluches-rubio", title: "Arreglos en Rubio", text: "Armado en la sucursal, contra entrega." },
              { href: "/arreglos-peluches-san-cristobal", title: "Arreglos en San Cristóbal", text: "Para todo Táchira, con MRW y Zoom." },
              { href: "/arreglos-peluches-barquisimeto", title: "Arreglos en Barquisimeto", text: "Con globo, papel y moño." },
              { href: "/navidad", title: "Navidad", text: "Todos los regalos de la temporada." },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl border p-4 hover:bg-secondary">
                <h3 className="font-semibold text-sm">{l.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{l.text}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { ChevronDown, Check, MessageCircle, Ruler, Truck, Droplets, Gift } from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"
const PRICE_COP = 25000

const designs = [
  {
    name: "En tina de madera",
    src: "/images/cojines/capibara-tina.webp",
    alt: "Cojín de capibara metido en una tina de madera con naranjas alrededor",
    text: "El capibara con los ojos cerrados dentro de una tina de madera pintada a rayas, con naranjas, ramitas y goticas de agua. Es el diseño más tranquilo de los tres.",
  },
  {
    name: "Con patito en el lomo",
    src: "/images/cojines/capibara-patito.webp",
    alt: "Cojín de capibara acostado en el pasto con un patito amarillo encima del lomo",
    text: "El capibara acostado en el pasto, con un patito amarillo parado en el lomo y una naranja en la cabeza. Es el que más se regala a niños y a quien tiene mascotas.",
  },
  {
    name: "Con su cría",
    src: "/images/cojines/capibara-cria.webp",
    alt: "Cojín de capibara con su cría y naranjitas entre flores",
    text: "El capibara grande con la cría al lado, entre florecitas y naranjitas. Es el que se regala a mamás y el que se pide para baby shower.",
  },
]

const facts = [
  { icon: Ruler, title: "35 cm por lado", text: "El mismo tamaño del cojín cuadrado de siempre: se abraza y se ve bien encima de la cama." },
  { icon: Gift, title: "Tres diseños", text: "Tina de madera, patito en el lomo y con su cría. Todos con la palabra Capybara estampada." },
  { icon: Truck, title: "Envío nacional", text: "Colombia por Interrapidísimo y Servientrega; Venezuela por MRW, Zoom y Tealca." },
  { icon: Droplets, title: "Lavable", text: "Tela hipoalergénica que no destiñe. Se lava a máquina en ciclo suave." },
]

interface Props {
  faq: { q: string; a: string }[]
}

export default function CapibaraLanding({ faq }: Props) {
  const { isColombia } = useGeolocation()
  const [open, setOpen] = useState<number | null>(0)
  const price = formatPriceCurrency(PRICE_COP, isColombia)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="container mx-auto px-4 pt-8 pb-6">
          <nav className="text-sm text-muted-foreground mb-4" aria-label="Ruta">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/cojines" className="hover:underline">Cojines</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Cojín de capibara</span>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-3">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src={designs[0].src}
                  alt={designs[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {designs.slice(1).map((d) => (
                  <div key={d.src} className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                    <Image src={d.src} alt={d.alt} fill sizes="(max-width: 768px) 50vw, 22vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Cojín de Capibara</h1>
              <p className="mt-3 text-muted-foreground">
                Cojín cuadrado de 35 cm con un capibara estampado a todo color. Lo hacemos nosotros en tres
                diseños: el capibara en su tina de madera con naranjas, el que lleva un patito en el lomo y el
                que va con su cría. No es de marca licenciada: el dibujo es de la fábrica.
              </p>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-3xl font-bold">{price}</span>
                <span className="text-sm text-muted-foreground pb-1">cojín de 35 cm</span>
              </div>

              <ul className="mt-5 space-y-2 text-sm">
                {["Tres diseños disponibles", "Relleno incluido y armado", "Pago por Nequi, Daviplata o Binance/USDT", "Envío a Colombia y Venezuela"].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/cojines"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90"
                >
                  Ver los cojines
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero un cojín de capibara. ¿Me ayudan con el diseño y el envío?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 font-medium hover:bg-secondary"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedirlo por WhatsApp
                </a>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Si entras desde Colombia ves el precio en pesos; desde Venezuela o cualquier otro país, en dólares.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Los tres diseños</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Todos son el mismo cojín cuadrado de 35 cm, con tela suave y el dibujo impreso en la tela, no es un
            parche pegado encima. Lo único que cambia es el dibujo del capibara.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {designs.map((d) => (
              <article key={d.src} className="overflow-hidden rounded-2xl border">
                <div className="relative aspect-square bg-secondary">
                  <Image src={d.src} alt={d.alt} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{d.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Qué es un cojín de capibara</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="space-y-3 text-muted-foreground">
              <p>
                Es un cojín cuadrado para la cama o el sofá, con un capibara dibujado en la tela. El capibara es
                el roedor más grande del mundo y se volvió el animal de moda en Venezuela y Colombia: el que
                aparece con naranjas en la cabeza, el que se mete en el agua caliente y el que se deja poner
                cualquier cosa encima. Por eso los tres diseños van con naranjas.
              </p>
              <p>
                Se usa como cojín decorativo, como regalo y como compañía para dormir. Al ser de 35 cm no es un
                cojín de adorno pequeño: es el tamaño que se abraza. Y como el dibujo va impreso a todo color,
                no se borra con el uso ni con el lavado.
              </p>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>
                El cojín llega relleno y armado. La tela es hipoalergénica y suave al tacto, con relleno blando
                que le da cuerpo para que se sostenga solo encima de la cama. Se lava a máquina en ciclo suave,
                dentro de una funda, y se seca a la sombra.
              </p>
              <p>
                Si lo quieres con un nombre, una fecha o la cara de alguien, también se hace: el{" "}
                <Link href="/cojines" className="underline">cojín personalizado</Link>{" "}
                cuesta US$35 y nos pasas la imagen para confirmarte cómo queda antes de imprimir.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.title} className="rounded-xl border p-4">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-2 font-semibold text-sm">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Cómo se pide</h2>
          <ol className="mt-4 space-y-3 max-w-2xl">
            {[
              "Eliges el diseño: tina de madera, patito en el lomo o con su cría.",
              "Nos escribes por WhatsApp o lo agregas al pedido desde la página de cojines, y nos dices la ciudad a donde va.",
              "Pagas por Nequi, Daviplata o Binance/USDT. En Venezuela también se recibe el pago en bolívares y en dólares.",
              "Te confirmamos el valor del envío según la ciudad y despachamos: Colombia por Interrapidísimo o Servientrega, Venezuela por MRW, Zoom o Tealca.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            El envío no va incluido en el precio del cojín: se cotiza según la ciudad y se suma al confirmar el
            pedido. Los detalles están en <Link href="/envios" className="underline">envíos</Link>.
          </p>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Preguntas sobre el cojín de capibara</h2>
          <div className="mt-4 max-w-3xl divide-y rounded-xl border">
            {faq.map((item, i) => (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left font-medium"
                  aria-expanded={open === i}
                >
                  {item.q}
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <p className="px-4 pb-4 text-sm text-muted-foreground">{item.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold">Otros cojines de la fábrica</h2>
          <p className="mt-2 text-muted-foreground">
            Todos salen del mismo taller y se pueden combinar en un solo pedido.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/cojines/cojin-corazon-te-amo", title: "Cojín Corazón Te Amo", text: "Corazón de 35 cm con dos gaticos y la frase TE AMO." },
              { href: "/cojines/cojin-cuadrado-snoopy", title: "Cojín Cuadrado Snoopy", text: "Cuadrado de 35 cm con Snoopy, para fans y para niños." },
              { href: "/cojines/cojin-cuadrado-hello-kitty", title: "Cojín Cuadrado Hello Kitty", text: "El clásico de Hello Kitty en cojín cuadrado de 35 cm." },
              { href: "/cojines", title: "Todos los cojines", text: "Corazones, cuadrados y personalizados con foto." },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl border p-4 hover:bg-secondary">
                <h3 className="font-semibold text-sm">{l.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{l.text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            ¿Compras para revender? Los cojines también van al{" "}
            <Link href="/ventas-al-mayor" className="underline">por mayor</Link>, con catálogo en dólares y
            precios sin IVA.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}

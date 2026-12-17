"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { ChevronDown, Check, MessageCircle, Truck, MapPin, Store, Clock } from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"

const sizes = [
  { label: "40 cm", cop: 55000 },
  { label: "60 cm", cop: 75000 },
  { label: "1 metro", cop: 125000 },
]

const gallery = [
  { src: "/images/peluches/arreglos/9.webp", alt: "Peluche con globo de corazón rojo que dice te amo" },
  { src: "/images/peluches/arreglos/15.webp", alt: "Peluche con globo de estrella dorada que dice felicitaciones" },
  { src: "/images/peluches/arreglos/23.webp", alt: "Peluche con globo naranja que dice te quiero" },
]

interface Props {
  faq: { q: string; a: string }[]
}

export default function ArreglosSanCristobal({ faq }: Props) {
  const { isColombia } = useGeolocation()
  const [open, setOpen] = useState<number | null>(0)
  const price = (cop: number) => formatPriceCurrency(cop, isColombia)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="container mx-auto px-4 pt-8 pb-6">
          <nav className="text-sm text-muted-foreground mb-4" aria-label="Ruta">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/floristeria" className="hover:underline">Arreglos de peluche</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">San Cristóbal</span>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary">
                <Image src={gallery[0].src} alt={gallery[0].alt} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {gallery.slice(1).map((g) => (
                  <div key={g.src} className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                    <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 22vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Arreglos de peluche con globo en San Cristóbal
              </h1>
              <p className="mt-3 text-muted-foreground">
                Peluche con globo metálico, papel, moño y cinta, armado en la fábrica. Para San Cristóbal y todo
                Táchira sale desde nuestra sucursal de Rubio, así que el pedido no da la vuelta larga.
              </p>

              <div className="mt-5 rounded-xl border-2 border-primary bg-primary/5 p-4">
                <p className="flex items-center gap-2 text-base font-bold">
                  <Check className="h-5 w-5 text-primary" />
                  Contra entrega en Táchira
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pagas cuando recibes el arreglo, no por adelantado. Se despacha con MRW o Zoom y el pago se
                  hace al momento de la entrega.
                </p>
              </div>

              <div className="mt-3 rounded-xl border border-primary/30 bg-secondary/40 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin className="h-4 w-4 text-primary" />
                  Sucursal en Rubio, estado Táchira
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  La fábrica está en Cúcuta y la sucursal en Rubio. Por eso un pedido de San Cristóbal se arma y
                  despacha desde el lado venezolano, no desde el otro extremo del país.
                </p>
              </div>

              <div className="mt-5 space-y-2">
                {sizes.map((s) => (
                  <div key={s.label} className="flex items-center justify-between rounded-lg border px-4 py-3">
                    <span className="font-medium">Peluche de {s.label}</span>
                    <span className="font-bold">{price(s.cop)}</span>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">Arreglo incluido: globo, papel, moño y cinta.</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero un arreglo de peluche con globo para San Cristóbal. ¿Me ayudan?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedirlo por WhatsApp
                </a>
                <Link href="/ciudad/san-cristobal" className="inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-secondary">
                  Ver la tienda de San Cristóbal
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Qué cambia cuando el pedido va a Táchira</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Store,
                title: "Sale de Rubio",
                text: "La sucursal está en el estado, así que el arreglo no cruza medio país para llegar a San Cristóbal.",
              },
              {
                icon: Truck,
                title: "MRW y Zoom",
                text: "Son las dos transportadoras con las que trabajamos en Táchira. El valor del envío se cotiza según la zona donde estés.",
              },
              {
                icon: Clock,
                title: "Fecha que sí se cumple",
                text: "El arreglo se arma el día que se confirma el pago. Si es para una fecha exacta, se pide con margen.",
              },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border p-4">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-2 font-semibold text-sm">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Si estás en el estado y te sirve más coordinar el retiro en Rubio, escríbenos antes de pagar: te
            confirmamos si el modelo y la fecha lo permiten.
          </p>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Para qué se piden estos arreglos en San Cristóbal</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Cumpleaños", text: "Globo «feliz cumpleaños» o el número de la edad, con el peluche que elijas y pago contra entrega." },
              { title: "Aniversarios", text: "Globo de corazón con «te amo» o «te quiero», en 40 cm o 60 cm." },
              { title: "Graduaciones", text: "Globo de estrella con «felicitaciones», para bachilleres y universitarios." },
              { title: "Detalles sin motivo", text: "El arreglo de 40 cm es el que más se manda cuando no hay fecha especial." },
            ].map((o) => (
              <div key={o.title} className="rounded-xl border p-4">
                <h3 className="font-semibold text-sm">{o.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{o.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Tiendas y revendedores de Táchira</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            La ventaja de la sucursal también sirve para comprar al por mayor: peluches sueltos, sin relleno o
            armados como arreglo, con el catálogo en dólares y precios sin IVA. El mínimo es de 100 unidades y se
            puede combinar peluche con arreglo en el mismo pedido.
          </p>
          <Link href="/ventas-al-mayor" className="mt-4 inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-secondary">
            Ver precios al por mayor
          </Link>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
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
          <h2 className="text-2xl font-bold">Otras ciudades y enlaces útiles</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/arreglos-peluches-barquisimeto", title: "Barquisimeto", text: "Arreglos con globo para Lara." },
              { href: "/ciudad/rubio", title: "Rubio", text: "La ciudad de la sucursal, en el estado Táchira." },
              { href: "/peluches", title: "Peluches", text: "Más de 60 modelos en 40 cm, 60 cm y 1 metro." },
              { href: "/envios", title: "Envíos", text: "Cómo despachamos a Colombia y Venezuela." },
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

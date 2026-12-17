"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { ChevronDown, Check, MessageCircle, Truck, Gift, Clock } from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"

const sizes = [
  { label: "40 cm", cop: 55000, note: "El tamaño de siempre para regalar: cabe en una mesa y se abraza." },
  { label: "60 cm", cop: 75000, note: "El más pedido: se ve grande en la foto y no es incómodo de cargar." },
  { label: "1 metro", cop: 125000, note: "El que se recuerda. Llega en su propio bulto." },
]

const gallery = [
  { src: "/images/peluches/arreglos/18.webp", alt: "Peluche con globo de corazón rojo que dice te amo" },
  { src: "/images/peluches/arreglos/16.webp", alt: "Peluche con globo negro que dice FELIZ CUMPLE" },
  { src: "/images/peluches/arreglos/14.webp", alt: "Peluche con globo rojo redondo que dice te quiero" },
  { src: "/images/peluches/arreglos/21.webp", alt: "Peluche con globo metalizado en forma del número 4" },
]

interface Props {
  faq: { q: string; a: string }[]
}

export default function ArreglosBarquisimeto({ faq }: Props) {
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
            <span className="text-foreground">Barquisimeto</span>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {gallery.slice(1).map((g) => (
                  <div key={g.src} className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                    <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 33vw, 15vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Arreglos de peluche con globo en Barquisimeto
              </h1>
              <p className="mt-3 text-muted-foreground">
                El peluche que elijas, con globo metálico, papel, moño y cinta. Se arma en la fábrica y se
                despacha a Barquisimeto. El arreglo va incluido en el precio: el globo y la presentación no se
                cobran aparte.
              </p>

              <div className="mt-6 space-y-3">
                {sizes.map((s) => (
                  <div key={s.label} className="flex items-start justify-between gap-4 rounded-xl border p-4">
                    <div>
                      <p className="font-semibold">Peluche de {s.label}</p>
                      <p className="text-sm text-muted-foreground">{s.note}</p>
                    </div>
                    <span className="shrink-0 text-lg font-bold">{price(s.cop)}</span>
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm">
                {[
                  "Globo con el mensaje que pidas, o con el número de la edad",
                  "Más de 60 modelos de peluche para escoger",
                  "Pago por Nequi, Daviplata, bolívares o Binance/USDT",
                  "Envío a Barquisimeto por MRW, Zoom o Tealca",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero un arreglo de peluche con globo para Barquisimeto. ¿Me ayudan a elegir el peluche?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedirlo por WhatsApp
                </a>
                <Link
                  href="/peluches"
                  className="inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-secondary"
                >
                  Ver los peluches
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Los precios de esta página son solo para arreglos (peluche con globo, papel y moño). El peluche
                suelto tiene su propio precio en la tienda.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Qué lleva el arreglo</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Gift, title: "El peluche", text: "El modelo que escojas, entre más de 60 referencias de la fábrica." },
              { icon: Check, title: "Globo metálico", text: "Corazón, estrella, redondo o el número de la edad, con el mensaje que pidas." },
              { icon: Clock, title: "Papel, moño y cinta", text: "El peluche va envuelto y amarrado, listo para entregar sin envolverlo otra vez." },
              { icon: Truck, title: "Envío a Barquisimeto", text: "Se despacha por MRW, Zoom o Tealca; el valor se cotiza según la zona de entrega." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border p-4">
                <f.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-2 font-semibold text-sm">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Cómo se pide un arreglo para Barquisimeto</h2>
          <ol className="mt-4 space-y-3 max-w-2xl">
            {[
              "Escoges el peluche y el tamaño: 40 cm, 60 cm o 1 metro.",
              "Nos dices el mensaje del globo y la fecha en que lo necesitas.",
              "Pagas por Nequi, Daviplata, bolívares o Binance/USDT.",
              "Te confirmamos el valor del envío a Barquisimeto y despachamos por la transportadora que te sirva.",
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
            Los detalles de despacho están en <Link href="/envios" className="underline">envíos</Link>. Si es para
            una fecha exacta, dínoslo al pedir: el arreglo se arma el mismo día que se confirma el pago.
          </p>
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
          <h2 className="text-2xl font-bold">También despachamos a otras ciudades</h2>
          <p className="mt-2 text-muted-foreground">
            El mismo arreglo, con el envío cotizado según la ciudad.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/ciudad/maracay", title: "Maracay", text: "Arreglos y peluches con envío por MRW, Zoom y Tealca." },
              { href: "/ciudad/valencia", title: "Valencia", text: "Peluches y arreglos para Carabobo." },
              { href: "/ciudad/san-cristobal", title: "San Cristóbal", text: "En la frontera: la ruta más corta desde la fábrica." },
              { href: "/floristeria", title: "Todos los arreglos", text: "Los arreglos de peluche con globo, papelería y moño." },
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

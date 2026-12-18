"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { ChevronDown, Check, MessageCircle, Ruler, Truck, Gift, ImageIcon, Clock, Package } from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"

const ICONS: Record<string, typeof Ruler> = {
  ruler: Ruler,
  truck: Truck,
  gift: Gift,
  image: ImageIcon,
  clock: Clock,
  package: Package,
  check: Check,
}

export interface PriceRow {
  label: string
  price: number | string
  note?: string
}

export interface IntentLandingProps {
  h1: string
  kicker: string
  intro: string
  hero: { src: string; alt: string }
  highlights: { icon: string; title: string; text: string }[]
  pricesTitle: string
  prices: PriceRow[]
  pricesNote?: string
  galleryTitle: string
  gallery: { src: string; alt: string; caption?: string }[]
  steps: { title: string; text: string }[]
  shippingText: string
  shippingDetail: string
  faq: { q: string; a: string }[]
  breadcrumb: { label: string; href?: string }[]
  waMessage: string
}

export default function IntentLanding({
  h1,
  kicker,
  intro,
  hero,
  highlights,
  pricesTitle,
  prices,
  pricesNote,
  galleryTitle,
  gallery,
  steps,
  shippingText,
  shippingDetail,
  faq,
  breadcrumb,
  waMessage,
}: IntentLandingProps) {
  const { isColombia } = useGeolocation()
  const [open, setOpen] = useState<number | null>(0)
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`
  const fmt = (p: number | string) => (typeof p === "number" ? formatPriceCurrency(p, isColombia) : p)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="container mx-auto px-4 pt-8 pb-6">
          <nav className="text-sm text-muted-foreground mb-4" aria-label="Ruta">
            {breadcrumb.map((item, i) => (
              <span key={item.label}>
                {i > 0 && <span className="mx-2">/</span>}
                {item.href ? (
                  <Link href={item.href} className="hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-foreground">{item.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">{kicker}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{h1}</h1>
              <p className="text-foreground/80 leading-relaxed mb-6">{intro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedir por WhatsApp
                </a>
                <Link
                  href="/peluches"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-primary/60"
                >
                  Ver catálogo
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
              <Image src={hero.src} alt={hero.alt} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => {
              const Icon = ICONS[h.icon] ?? Check
              return (
                <div key={h.title} className="rounded-xl border border-border bg-white p-4">
                  <Icon className="h-5 w-5 text-primary mb-2" />
                  <p className="font-semibold text-foreground mb-1">{h.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{h.text}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">{pricesTitle}</h2>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <tbody>
                {prices.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 1 ? "bg-muted/40" : "bg-white"}>
                    <td className="px-4 py-3 align-top">
                      <span className="font-medium text-foreground">{row.label}</span>
                      {row.note && <span className="block text-xs text-muted-foreground mt-1">{row.note}</span>}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-foreground whitespace-nowrap">{fmt(row.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pricesNote && <p className="text-xs text-muted-foreground mt-3">{pricesNote}</p>}
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">{galleryTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g) => (
              <figure key={g.src} className="overflow-hidden rounded-xl border border-border bg-white">
                <div className="relative aspect-square">
                  <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                {g.caption && <figcaption className="px-3 py-2 text-xs text-muted-foreground">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Cómo se pide</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-border bg-white p-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary mb-2">
                  {i + 1}
                </span>
                <p className="font-semibold text-foreground mb-1">{s.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="container mx-auto px-4 py-8">
          <div className="rounded-xl border border-border bg-white p-5">
            <div className="flex items-start gap-3">
              <Truck className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h2 className="text-lg font-bold text-foreground mb-1">Envío</h2>
                <p className="text-sm text-foreground/80 leading-relaxed">{shippingText}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">{shippingDetail}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Preguntas frecuentes</h2>
          <div className="divide-y divide-border rounded-xl border border-border bg-white">
            {faq.map((item, i) => (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  aria-expanded={open === i}
                >
                  <span className="font-medium text-foreground">{item.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">{item.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 pb-12">
          <div className="rounded-2xl bg-primary/5 border border-primary/20 p-6 text-center">
            <h2 className="text-xl font-bold text-foreground mb-2">¿Lo armamos para tu fecha?</h2>
            <p className="text-sm text-foreground/80 mb-4">
              Escríbenos con la fecha y la ciudad y te confirmamos qué alcanza a llegar.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

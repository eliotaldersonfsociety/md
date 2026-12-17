"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { ChevronDown, Check, MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"

export interface PriceRow {
  label: string
  cop: number
}

export interface InfoBlock {
  title: string
  text: string
}

export interface CityLandingProps {
  whatsappText: string
  h1: string
  intro: string
  badge?: { title: string; text: string }
  prices?: PriceRow[]
  priceNote?: string
  gallery: { src: string; alt: string }[]
  bullets?: string[]
  blocks: InfoBlock[]
  steps?: string[]
  sections?: { title: string; paragraphs: string[] }[]
  faq: { q: string; a: string }[]
  links: { href: string; title: string; text: string }[]
  ctaSecondary?: { href: string; label: string }
  footnote?: string
  breadcrumb: { href: string; label: string }[]
  current: string
}

export default function CityLanding(props: CityLandingProps) {
  const { isColombia } = useGeolocation()
  const [open, setOpen] = useState<number | null>(0)
  const price = (cop: number) => formatPriceCurrency(cop, isColombia)
  const main = props.gallery[0]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="container mx-auto px-4 pt-8 pb-6">
          <nav className="text-sm text-muted-foreground mb-4" aria-label="Ruta">
            <Link href="/" className="hover:underline">Inicio</Link>
            {props.breadcrumb.map((b) => (
              <span key={b.href}>
                <span className="mx-2">/</span>
                <Link href={b.href} className="hover:underline">{b.label}</Link>
              </span>
            ))}
            <span className="mx-2">/</span>
            <span className="text-foreground">{props.current}</span>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary">
                <Image src={main.src} alt={main.alt} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
              </div>
              {props.gallery.length > 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {props.gallery.slice(1).map((g) => (
                    <div key={g.src} className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                      <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 22vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{props.h1}</h1>
              <p className="mt-3 text-muted-foreground">{props.intro}</p>

              {props.badge && (
                <div className="mt-5 rounded-xl border-2 border-primary bg-primary/5 p-4">
                  <p className="flex items-center gap-2 text-base font-bold">
                    <Check className="h-5 w-5 text-primary" />
                    {props.badge.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{props.badge.text}</p>
                </div>
              )}

              {props.prices && props.prices.length > 0 && (
                <div className="mt-4 space-y-2">
                  {props.prices.map((p) => (
                    <div key={p.label} className="flex items-center justify-between rounded-lg border px-4 py-3">
                      <span className="font-medium">{p.label}</span>
                      <span className="font-bold">{price(p.cop)}</span>
                    </div>
                  ))}
                  {props.priceNote && <p className="text-xs text-muted-foreground">{props.priceNote}</p>}
                </div>
              )}

              {props.bullets && (
                <ul className="mt-5 space-y-2 text-sm">
                  {props.bullets.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(props.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedirlo por WhatsApp
                </a>
                {props.ctaSecondary && (
                  <Link href={props.ctaSecondary.href} className="inline-flex items-center justify-center rounded-lg border px-6 py-3 font-medium hover:bg-secondary">
                    {props.ctaSecondary.label}
                  </Link>
                )}
              </div>
              {props.footnote && <p className="mt-3 text-xs text-muted-foreground">{props.footnote}</p>}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {props.blocks.map((b) => (
              <div key={b.title} className="rounded-xl border p-4">
                <h3 className="font-semibold text-sm">{b.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {props.sections?.map((s) => (
          <section key={s.title} className="container mx-auto px-4 py-6">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            <div className="mt-3 max-w-2xl space-y-3 text-muted-foreground">
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}

        {props.steps && (
          <section className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold">Cómo se pide</h2>
            <ol className="mt-4 space-y-3 max-w-2xl">
              {props.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
          <div className="mt-4 max-w-3xl divide-y rounded-xl border">
            {props.faq.map((item, i) => (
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
          <h2 className="text-2xl font-bold">Enlaces útiles</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {props.links.map((l) => (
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

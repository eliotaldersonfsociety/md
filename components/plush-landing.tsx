"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import type { PlushLanding } from "@/lib/plush-landings"
import type { Occasion } from "@/lib/line-landings"
import { cn } from "@/lib/utils"
import {
  ChevronRight,
  Check,
  MessageCircle,
  Gift,
  Package,
  Sparkles,
  Heart,
  Ruler,
  Truck,
  Droplets,
  ChevronDown,
} from "lucide-react"

const WHATSAPP_NUMBER = "573112814787"

const includeIcons = {
  gift: Gift,
  package: Package,
  sparkles: Sparkles,
  heart: Heart,
}

interface RelatedPlush {
  slug: string
  name: string
  image: string
  price: number
}

interface PlushLandingPageProps {
  plush: PlushLanding & { occasions?: Occasion[] }
  related: RelatedPlush[]
  categoryLabel?: string
  routePrefix?: string
  mercadoLibreUrl?: string
}

export default function PlushLandingPage({
  plush,
  related,
  categoryLabel = "Peluches",
  routePrefix = "peluche",
  mercadoLibreUrl,
}: PlushLandingPageProps) {
  const occasions = plush.occasions ?? []
  const { isColombia } = useGeolocation()
  const [activeSize, setActiveSize] = useState(0)
  const [activeImage, setActiveImage] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const price = (value: number) => formatPriceCurrency(value, isColombia)
  const usd = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)
  const size = plush.sizes[activeSize]
  const sizePrice = (option: { price: number; usd?: number }) => (option.usd ? usd(option.usd) : price(option.price))

  const gallery = [
    { src: plush.heroImage, alt: plush.heroImageAlt },
    ...plush.lifestyle.map((image) => ({ src: image.src, alt: image.alt })),
  ]
  const hasLifestyle = plush.lifestyle.length > 0

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, quiero pedir el ${plush.name} de ${size.label}. Precio: ${price(size.price)}`,
  )}`

  const wholesaleHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, quiero cotizar el ${plush.name} al por mayor (desde 100 unidades).`,
  )}`

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Migas de pan */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Inicio
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href={`/${categoryLabel.toLowerCase()}`} className="hover:text-primary">
              {categoryLabel}
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground">{plush.shortName}</span>
          </nav>
        </div>
      </div>

      {/* Portada: galería + ficha rápida */}
      <section className="bg-gradient-to-b from-secondary/50 to-background">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-white">
                <Image
                  src={gallery[activeImage].src}
                  alt={gallery[activeImage].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-4 gap-3">
                {gallery.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver ${image.alt}`}
                    className={cn(
                      "relative aspect-square overflow-hidden rounded-xl border bg-white transition",
                      index === activeImage
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border hover:border-primary/60",
                    )}
                  >
                    <Image src={image.src} alt={image.alt} fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{plush.lifestyleNote}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Diseño propio · no licenciado
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground md:text-4xl">{plush.name}</h1>
              <p className="mt-2 text-lg text-muted-foreground">{plush.tagline}</p>
              {plush.badge && (
                <span className="mt-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  {plush.badge}
                </span>
              )}

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <span className="text-3xl font-bold text-primary">{sizePrice(size)}</span>
                {!size.usd && size.originalPrice ? (
                  <span className="pb-1 text-lg text-muted-foreground line-through">{price(size.originalPrice)}</span>
                ) : null}
                <span className="pb-1 text-sm text-muted-foreground">
                  Tamaño {size.label}
                  {size.usd ? " · precio en dólares" : ""}
                </span>
              </div>

              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-foreground">Elige el tamaño</p>
                <div className="grid grid-cols-2 gap-3">
                  {plush.sizes.map((option, index) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setActiveSize(index)}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition",
                        index === activeSize
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-border bg-card hover:border-primary/60",
                      )}
                    >
                      <span className="block text-sm font-semibold text-foreground">{option.label}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{sizePrice(option)}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{plush.sizeHelp}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1eb257]"
                >
                  <MessageCircle className="size-5" />
                  Pedir por WhatsApp
                </a>
                <Link
                  href={`/peluches/${plush.productSlug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-semibold text-foreground transition hover:border-primary hover:text-primary"
                >
                  Ver ficha y comprar
                </Link>
              </div>

              <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Diseño propio, no licenciado
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Envíos a Colombia y Venezuela
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Precios al por mayor desde 100 unidades
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Tela hipoalergénica, lavable
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Se puede personalizar con mensaje
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diseño propio: el argumento principal */}
      <section id="diseno-propio" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div
            className={cn(
              "grid gap-8 rounded-3xl border border-border bg-card p-6 md:p-10 lg:items-center",
              plush.workshop ? "lg:grid-cols-[1.15fr_0.85fr]" : "lg:grid-cols-1",
            )}
          >
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                Diseño propio
              </span>
              <h2 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">{plush.exclusive.headline}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{plush.exclusive.text}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {plush.exclusive.points.map((point) => (
                  <div key={point.title} className="rounded-2xl border border-border bg-secondary/40 p-4">
                    <h3 className="text-sm font-semibold text-foreground">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                  </div>
                ))}
              </div>
            </div>
            {plush.workshop && (
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={plush.workshop.src}
                  alt={plush.workshop.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ocasión */}
      {occasions.length > 0 && (
        <section id="ocasiones" className="pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 text-center">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                El momento
              </span>
              <h2 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">Para qué ocasión se compra</h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                El mismo {plush.noun ?? "producto"}, en el momento en que se entrega.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {occasions.map((occasion) => (
                <figure key={occasion.title} className="overflow-hidden rounded-2xl border border-border bg-card">
                  {occasion.src && (
                    <div className="relative aspect-[4/5] w-full bg-white">
                      <Image
                        src={occasion.src}
                        alt={occasion.alt ?? occasion.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <figcaption className="p-5">
                    <h3 className="text-base font-semibold text-foreground">{occasion.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{occasion.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Descripción */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Cómo es el {plush.shortName}</h2>
            {plush.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section id="incluye" className="bg-muted/30 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Qué incluye
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Lo que llega cuando lo pides</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Tal como sale en las fotos: el peluche, su presentación y lo que le quieras agregar.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plush.includes.map((item) => {
              const Icon = includeIcons[item.icon]
              return (
                <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
                  <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Materiales */}
      <section id="materiales" className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                De qué está hecho
              </span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Materiales y detalles</h2>
              <p className="mt-3 text-muted-foreground">
                Lo que ves en la foto es lo que recibes: la misma tela, el mismo relleno y el mismo diseño.
              </p>
              <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-5">
                <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Droplets className="size-4 text-primary" />
                  Se puede lavar a máquina
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Telas hipoalergénicas de alta calidad, que no se destiñen.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {plush.materials.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galería de catálogo */}
      {hasLifestyle && (
      <section id="galeria" className="bg-muted/30 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Galería
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Así se ve en la vida diaria</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Para ella, en pareja y para los niños: tres formas de entregarlo.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {plush.lifestyle.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/5] w-full bg-white">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted-foreground">{plush.lifestyleNote}</p>
        </div>
      </section>
      )}

      {/* Tamaños */}
      <section id="tamanos" className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Tamaños
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Cuánto mide y cuánto cuesta</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{plush.sizeNote}</p>
          </div>
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            {plush.sizes.map((option) => (
              <div
                key={option.label}
                className={cn(
                  "rounded-2xl border bg-card p-6",
                  option.label === size.label ? "border-primary ring-2 ring-primary/20" : "border-border",
                )}
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Ruler className="size-4" />
                  <span className="text-sm">Alto {option.cm} cm</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-foreground">{option.label}</p>
                <p className="mt-1 text-lg font-semibold text-primary">{sizePrice(option)}</p>
                {!option.usd && option.originalPrice ? (
                  <p className="text-sm text-muted-foreground line-through">{price(option.originalPrice)}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quién */}
      <section className="bg-muted/30 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Para quién es
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Ocasiones en las que funciona</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {plush.forWhom.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md"
              >
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Ver ideas
                  <ChevronRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cuidados */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Cómo cuidarlo</h2>
            <ul className="mt-5 space-y-3">
              {plush.care.map((item) => (
                <li key={item.slice(0, 24)} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="faq" className="bg-muted/30 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Preguntas
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">Lo que más nos preguntan</h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-3">
            {plush.faq.map((item, index) => (
              <div key={item.q} className="overflow-hidden rounded-xl border border-border bg-card">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left"
                >
                  <span className="font-medium text-foreground">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 text-muted-foreground transition-transform",
                      openFaq === index && "rotate-180",
                    )}
                  />
                </button>
                {openFaq === index && <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {mercadoLibreUrl ? (
        <div className="container mx-auto px-4 pt-10">
          <p className="text-center text-sm text-muted-foreground">
            También lo puedes conseguir en{" "}
            <a
              href={mercadoLibreUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-medium underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              Mercado Libre
            </a>
          </p>
        </div>
      ) : null}

      {/* Cierre */}
      <section className="bg-[#1a1618] py-14 text-white md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Pide el {plush.shortName} hoy</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">
            Es un personaje que no se vende en otras tiendas. Te confirmamos disponibilidad, tamaño y envío por
            WhatsApp; si lo quieres al por mayor, también lo cotizamos.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#1a1618] transition hover:bg-white/90"
            >
              <MessageCircle className="size-5" />
              Pedir por WhatsApp
            </a>
            <a
              href={wholesaleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <Truck className="size-5" />
              Cotizar al por mayor
            </a>
          </div>
        </div>
      </section>

      {/* Otros peluches */}
      {related.length > 0 && (
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Otros peluches con ficha completa</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${routePrefix}/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary hover:shadow-md"
                >
                  <div className="relative aspect-[4/5] w-full bg-white">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground group-hover:text-primary">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Desde {price(item.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}

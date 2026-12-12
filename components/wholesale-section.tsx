import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Store, Rocket, TrendingUp, Users } from "lucide-react"

const benefits = [
  {
    icon: Store,
    title: "Surte tu negocio",
    text: "Una marca reconocida unida a tu negocio genera buenas ganancias para tus clientes.",
  },
  {
    icon: Rocket,
    title: "Inicia tu emprendimiento",
    text: "Somos la mejor opción para empezar, con productos de alta calidad y demanda constante.",
  },
  {
    icon: TrendingUp,
    title: "Rentabilidad",
    text: "Márgenes atractivos y productos que se venden por su calidad y su ternura.",
  },
  {
    icon: Users,
    title: "Soporte continuo",
    text: "Te acompañamos con asesoría y material de apoyo para tu negocio.",
  },
]

export function WholesaleSection() {
  return (
    <section id="mayoreo" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
            <Image
              src="/images/fondo/4.webp"
              alt="Taller de la fábrica de peluches"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Al por mayor
            </p>
            <h2 className="text-2xl font-bold text-foreground text-balance md:text-3xl">
              ¿Por qué elegir Fábrica de Peluches?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Vender nuestros productos es un emprendimiento rentable. Únete a nuestra red de
              distribuidores y haz crecer tu negocio con productos que enamoran a primera vista.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit.title}>
                  <benefit.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 text-base font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{benefit.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/573112814787"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1a1618] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Pedir la lista de precios
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/ventas-al-mayor"
                className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Cómo funciona
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

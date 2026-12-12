import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const stats = [
  { value: "+500", label: "productos" },
  { value: "+10 mil", label: "clientes" },
  { value: "15 años", label: "fabricando" },
]

export function HeroSection() {
  return (
    <section className="bg-background pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Hechos en nuestro taller
            </p>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Peluches gigantes con diseño propio
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Relleno antialérgico, felpa suave y envío a toda Colombia y Venezuela. Al detal o al
              por mayor desde 100 unidades.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#productos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Ver productos
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/573112814787"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Cotizar por WhatsApp
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</dt>
                  <dd className="text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
              <Image
                src="/images/arreglos/peluches/2.webp"
                alt="Peluche Mimi Gata de felpa verde con moño lila"
                fill
                priority
                className="object-contain p-6"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

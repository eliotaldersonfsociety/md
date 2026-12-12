import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Cojines",
    note: "Con mensaje, para regalar",
    image: "/images/categorias/2.webp",
    href: "/cojines",
  },
  {
    name: "Cervicales",
    note: "Para viaje y descanso",
    image: "/images/categorias/3.webp",
    href: "/cervicales",
  },
]

export function CojinesCervicalesSection() {
  return (
    <section id="cojines-cervicales" className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Confort
          </p>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Cojines y cervicales con diseño propio
          </h2>
          <p className="mt-3 text-muted-foreground">
            Diseños exclusivos para el descanso y la comodidad de tu familia.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary"
            >
              <div className="relative aspect-[16/10] bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="px-6 py-5">
                <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{category.note}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Ver más
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

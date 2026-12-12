import Image from "next/image"
import Link from "next/link"

const categories = [
  { name: "Peluches", note: "40 y 60 cm", image: "/images/categorias/1.webp", slug: "/peluches" },
  { name: "Cojines", note: "Con mensaje", image: "/images/categorias/2.webp", slug: "/cojines" },
  { name: "Cervicales", note: "Para viaje", image: "/images/categorias/3.webp", slug: "/cervicales" },
  { name: "Latas", note: "Sorpresa", image: "/images/categorias/4.webp", slug: "/latas" },
  { name: "Llaveros", note: "Por paquete", image: "/images/categorias/5.webp", slug: "/llaveros" },
  { name: "Ropa", note: "Para el peluche", image: "/images/categorias/6.webp", slug: "/ropa" },
]

export function CategoriesSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Categorías
          </p>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Qué estás buscando</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary"
            >
              <div className="relative aspect-[3/4] bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
              <div className="px-3 py-3">
                <p className="text-sm font-semibold text-foreground">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

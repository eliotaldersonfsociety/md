import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PathsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Al detal
            </p>
            <h2 className="mt-3 text-2xl font-bold text-foreground">Un regalo para alguien</h2>
            <p className="mt-3 text-muted-foreground">
              Elige el peluche, paga y te lo enviamos. Llega en 2 a 5 días hábiles.
            </p>
            <Link
              href="#productos"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Comprar al detal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col rounded-2xl border border-border bg-muted/40 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Al por mayor
            </p>
            <h2 className="mt-3 text-2xl font-bold text-foreground">Surtir tu negocio</h2>
            <p className="mt-3 text-muted-foreground">
              Desde 100 unidades, precio de fábrica y tu marca en el producto.
            </p>
            <Link
              href="/ventas-al-mayor"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Pedir la lista de precios
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

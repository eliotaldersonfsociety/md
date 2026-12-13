import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ShippingSection() {
  return (
    <section id="envios" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Envíos
          </p>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            De Cúcuta a donde estés
          </h2>
          <p className="mt-3 text-muted-foreground">
            El envío se cotiza según la ciudad y se suma al total.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-base font-semibold text-foreground">Colombia</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Interrapidísimo, Servientrega, Envía y MRW.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-base font-semibold text-foreground">Venezuela</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Zoom y MRW a las principales ciudades.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-base font-semibold text-foreground">Empaque</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Cada pedido va protegido y listo para regalar.
            </p>
          </div>
        </div>

        <Link
          href="/envios"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Ver tiempos y cobertura
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

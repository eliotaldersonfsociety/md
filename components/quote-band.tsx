import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function QuoteBand() {
  return (
    <section className="bg-foreground py-14 text-card md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-balance md:text-3xl">
              ¿Necesitas una cotización?
            </h2>
            <p className="mt-2 text-card/70">
              Escríbenos por WhatsApp y te respondemos el mismo día hábil.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/573112814787"
              className="inline-flex items-center justify-center rounded-full bg-card px-6 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              WhatsApp Colombia +57 311 281 4787
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-card/30 px-6 py-3 text-sm font-semibold text-card transition-colors hover:border-card"
            >
              Ver contacto
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

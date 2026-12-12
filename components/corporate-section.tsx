import Link from "next/link"
import { ArrowRight, Building2, Palette, Award, Boxes } from "lucide-react"

const features = [
  { icon: Palette, title: "Diseño personalizado", text: "Creamos productos únicos según la imagen de tu marca." },
  { icon: Boxes, title: "Mínimo 200 unidades", text: "Producción eficiente con precios competitivos." },
  { icon: Award, title: "Alta calidad", text: "Materiales premium que representan tu marca." },
  { icon: Building2, title: "Empresas reconocidas", text: "Hemos trabajado con grandes marcas del país." },
]

const audiences = [
  { title: "Regalos para empresas", text: "Mascotas y detalles corporativos" },
  { title: "Regalos para colegios", text: "Productos personalizados para estudiantes" },
  { title: "Regalos para eventos", text: "Recuerdos únicos para ocasiones especiales" },
]

export function CorporateSection() {
  return (
    <section id="corporativo" className="bg-[#1a1618] py-16 text-white md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
            Corporativo
          </p>
          <h2 className="text-2xl font-bold text-balance md:text-3xl">
            Llaveros y regalos corporativos
          </h2>
          <p className="mt-3 text-white/70">
            Creamos tu producto corporativo a partir de 200 unidades, con un proceso claro y un
            gran beneficio de posicionamiento de marca. Tu mascota corporativa cobra vida en
            nuestras manos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 border-y border-white/10 py-8 sm:grid-cols-3">
          {audiences.map((audience) => (
            <div key={audience.title}>
              <h3 className="text-base font-semibold text-white">{audience.title}</h3>
              <p className="mt-1 text-sm text-white/60">{audience.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title}>
              <feature.icon className="h-6 w-6 text-white/70" />
              <h3 className="mt-4 text-base font-semibold text-white">{feature.title}</h3>
              <p className="mt-1 text-sm text-white/60">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/desarrollos-corporativos"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1a1618] transition-opacity hover:opacity-90"
          >
            Solicitar cotización
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/empresas"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
          >
            Ver portafolio
          </Link>
        </div>
      </div>
    </section>
  )
}

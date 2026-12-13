"use client"

import Link from "next/link"
import { JsonLd, faqSchema } from "@/components/json-ld"
import { PENDIENTE, ENVIO, isPendiente } from "@/lib/site-pending"
import { cities } from "@/lib/cities-data"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"

interface ProductExtraProps {
  name: string
  category: string
  description?: string
  price: number
  variants: Array<{ label: string; price: number; priceUsd?: number }>
}

const topCities = ["caracas", "maracaibo", "cucuta"]

export function ProductExtra({ name, category, description, price, variants }: ProductExtraProps) {
  const { isColombia } = useGeolocation()
  const fmt = (n: number, usd?: number) => formatPriceCurrency(n, isColombia, usd)
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)
  const rows = variants.length > 0 ? variants : [{ label: "Precio", price, priceUsd: undefined as number | undefined }]

  const faq = [
    {
      q: `¿Cuánto cuesta ${name}?`,
      a: `El precio de ${name} depende del tamaño que elijas. Los precios por talla están en la tabla de esta página.`,
    },
    {
      q: `¿Envían ${name} a Venezuela y Colombia?`,
      a: "Sí, hacemos envíos a Colombia y Venezuela. Escríbenos por WhatsApp con tu ciudad y te confirmamos la entrega.",
    },
    {
      q: `¿Puedo comprar ${name} al por mayor?`,
      a: "Sí, hay precios al por mayor para pedidos desde 100 unidades. Cotiza por WhatsApp.",
    },
  ]

  return (
    <section className="py-12 bg-white border-t">
      <JsonLd data={faqSchema(faq)} />
      <div className="container mx-auto px-4 max-w-4xl space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-3">Descripción</h2>
          <p className="text-muted-foreground leading-relaxed">
            {description ||
              `${name} es un producto de la categoría ${categoryName.toLowerCase()} de Fábrica de Peluches Mundo Disney.`}{" "}
            Lo fabricamos para regalar en cumpleaños, aniversarios y fechas especiales.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Medidas y precios</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border rounded-lg">
              <thead className="bg-muted">
                <tr>
                  <th className="p-3 font-semibold">Tamaño o presentación</th>
                  <th className="p-3 font-semibold">Precio</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t">
                    <td className="p-3">{r.label}</td>
                    <td className="p-3 font-medium">{fmt(r.price, r.priceUsd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {!isPendiente(PENDIENTE.lavado) && (
          <div>
            <h2 className="text-2xl font-bold mb-3">Materiales y cuidados</h2>
            <p className="text-muted-foreground leading-relaxed">{PENDIENTE.lavado}</p>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold mb-3">Envíos a Venezuela y Colombia</h2>
          <ul className="text-muted-foreground leading-relaxed list-disc pl-5 space-y-1">
            <li>Transportadoras: {ENVIO.transportadoras}</li>
            <li>
              {ENVIO.costo}
              {!isPendiente(PENDIENTE.tarifaEnvio) && <> Tarifa de envío: {PENDIENTE.tarifaEnvio}</>}
            </li>
            {!isPendiente(PENDIENTE.tiempoEntrega) && <li>Tiempo de entrega: {PENDIENTE.tiempoEntrega}</li>}
          </ul>
          <p className="mt-3 text-muted-foreground">
            Mira cómo entregamos en{" "}
            {topCities.map((slug, i) => {
              const c = cities.find((x) => x.slug === slug)
              if (!c) return null
              return (
                <span key={slug}>
                  {i > 0 && ", "}
                  <Link href={`/ciudad/${slug}`} className="text-primary underline">
                    {c.name}
                  </Link>
                </span>
              )
            })}{" "}
            o en la <Link href="/envios" className="text-primary underline">página de envíos</Link>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Personalización</h2>
          <p className="text-muted-foreground leading-relaxed">
            Podemos agregar mensaje, lazo o tarjeta. Cuéntanos qué necesitas por WhatsApp.{" "}
            <Link href="/contacto" className="text-primary underline">Solicitar cotización</Link>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p className="text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            <Link href={`/${category}`} className="text-primary underline">Ver todos: {categoryName}</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

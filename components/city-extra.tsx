import Link from "next/link"
import { JsonLd, faqSchema } from "@/components/json-ld"
import { PENDIENTE, ENVIO, isPendiente } from "@/lib/site-pending"
import { allProducts } from "@/lib/products-data"
import { buildProductSlug } from "@/lib/slugify"
import { cities, countryName, getCityBySlug, type City } from "@/lib/cities-data"
import type { CityContent } from "@/lib/cities-content"

const fmt = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)

export function CityExtra({ city, content }: { city: City; content?: CityContent }) {
  const country = countryName(city)
  // Los pedidos desde Estados Unidos se entregan en Venezuela, así que la transportadora es la venezolana.
  const carriers =
    city.country === "colombia"
      ? "Interrapidísimo y Servientrega"
      : "MRW, Zoom y Tealca"

  const products = allProducts
    .filter((p) => ["peluches", "cojines", "cervicales", "llaveros", "latas"].includes(p.category || ""))
    .slice(0, 8)

  // Ciudades con contenido propio: sus preguntas ya están redactadas para esa plaza.
  const faq =
    content?.faqs ??
    [
      {
        q: `¿Hacen envíos a ${city.name}?`,
        a: `Sí. Enviamos a ${city.name}, ${country}, con ${carriers}. Escríbenos por WhatsApp con tu dirección y te confirmamos la entrega.`,
      },
      {
        q: `¿Cuánto cuesta el envío a ${city.name}?`,
        a: `${ENVIO.gratisDesde} Por debajo de ese valor, la transportadora cotiza el envío según tu dirección.`,
      },
      {
        q: `¿Puedo comprar al por mayor para ${city.name}?`,
        a: "Sí. Hay precios al por mayor desde 100 unidades. Cotiza por WhatsApp.",
      },
    ]

  const nearbyCities = content?.nearby
    ? content.nearby.map((slug) => getCityBySlug(slug)).filter((c): c is City => Boolean(c))
    : cities.filter((c) => c.slug !== city.slug && c.country === city.country)

  return (
    <section className="py-12 bg-white border-t">
      <JsonLd data={faqSchema(faq)} />
      <div className="container mx-auto px-4 max-w-5xl space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-4">Qué puedes pedir en {city.name}</h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {products.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/${(p.category || "peluches").toLowerCase()}/${buildProductSlug(p.name)}`}
                  className="text-primary underline"
                >
                  {p.name}
                </Link>{" "}
                <span className="text-muted-foreground">desde {fmt(p.variants?.[0]?.price || p.price)}</span>
              </li>
            ))}
          </ul>
        </div>

        {!content && (
          <div>
            <h2 className="text-2xl font-bold mb-3">Cómo entregamos en {city.name}</h2>
            <ul className="text-muted-foreground list-disc pl-5 space-y-1">
              <li>Transportadoras: {carriers}.</li>
              {!isPendiente(PENDIENTE.tiempoEntrega) && <li>Tiempo de entrega: {PENDIENTE.tiempoEntrega}</li>}
              <li>
                {ENVIO.gratisDesde}
                {!isPendiente(PENDIENTE.tarifaEnvio) && <> Tarifa de envío: {PENDIENTE.tarifaEnvio}</>}
              </li>
            </ul>
            <p className="mt-3 text-sm">
              Más información en <Link href="/envios" className="text-primary underline">envíos</Link>.
            </p>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold mb-3">Para regalar en {city.name}</h2>
          <p className="text-muted-foreground">
            Cumpleaños, <Link href="/san-valentin" className="text-primary underline">San Valentín</Link>,{" "}
            <Link href="/dia-de-la-madre" className="text-primary underline">Día de la Madre</Link>,{" "}
            <Link href="/navidad" className="text-primary underline">Navidad</Link>, amigo secreto y grados. También{" "}
            <Link href="/cojines" className="text-primary underline">cojines</Link> y{" "}
            <Link href="/peluches-gigantes" className="text-primary underline">peluches gigantes</Link>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Otras ciudades</h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {nearbyCities.map((c) => (
              <li key={c.slug}>
                <Link href={`/ciudad/${c.slug}`} className="text-primary underline">
                  Peluches en {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/envios" className="text-primary underline">
                Envíos y transportadoras
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

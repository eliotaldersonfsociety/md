"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MapPin, Truck, Gift, Sparkles, MessageCircle, Star, ArrowRight } from "lucide-react"
import { allProducts } from "@/lib/products-data"
import { useState } from "react"
import { buildProductSlug } from "@/lib/slugify"
import { WhatsAppModal } from "@/components/whatsapp-modal"
import { City } from "@/lib/cities-data"
import type { CityContent } from "@/lib/cities-content"
import { CityExtra } from "@/components/city-extra"

interface CityClientProps {
  city: City
  content?: CityContent
}

const cityProducts = allProducts
  .filter(p => p.category === "peluches" || p.category === "cojines" || p.category === "llaveros")
  .slice(0, 8)

export default function CityClient({ city, content }: CityClientProps) {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false)
  const [whatsAppMessage, setWhatsAppMessage] = useState("")

  const countryText = city.country === 'colombia' ? 'Colombia' : city.country === 'estados-unidos' ? 'Estados Unidos' : 'Venezuela'
  const departmentText = city.department || city.state || ''

  const openWhatsApp = (productName: string) => {
    setWhatsAppMessage(
      encodeURIComponent(
        `Hola, me interesa el producto "${productName}" para envío a ${city.name}, ${departmentText}, ${countryText}. ¿Tienen disponibilidad y cuál es el tiempo de entrega?`
      )
    )
    setIsWhatsAppOpen(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl">📍</div>
          <div className="absolute top-20 right-20 text-4xl">🧸</div>
          <div className="absolute bottom-20 left-1/4 text-5xl">🎁</div>
          <div className="absolute bottom-10 right-1/3 text-4xl">✨</div>
        </div>
        <div className="relative z-10 text-center px-4 py-20 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
            ✨ Envíos a {city.name}
          </span>
          {content ? (
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
              {content.h1}
            </h1>
          ) : (
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
              Peluches y Regalos en <span className="text-pink-300">{city.name}</span>
            </h1>
          )}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            {content
              ? content.lead
              : `Los mejores peluches personalizados, cojines y regalos únicos en ${city.name}, ${departmentText}, ${countryText}. Envíos rápidos y seguros.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90 font-semibold">
              <Link href="#productos">Ver Regalos <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold">
              <Link href="/contacto">Cotizar Personalizado</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="productos" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Nuestros Productos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Regalos para {city.name}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Los peluches, cojines y detalles más queridos para regalar en {city.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cityProducts.map((product) => {
              const productSlug = buildProductSlug(product.name)
              const productHref = `/${(product.category || "peluches").toLowerCase()}/${productSlug}`
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border"
                >
                  <Link href={productHref} className="block relative aspect-[3/4] overflow-hidden bg-gray-50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                      <Button
                        className="w-full bg-white text-primary hover:bg-white/90"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault()
                          openWhatsApp(product.name)
                        }}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Consultar
                      </Button>
                    </div>
                  </Link>
                  <div className="p-4">
                    <span className="text-xs text-primary font-medium uppercase tracking-wide">
                      {product.category === "peluches" ? "Peluche" : product.category === "cojines" ? "Cojín" : "Llavero"}
                    </span>
                    <h3 className="font-semibold text-lg mt-1 group-hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <span className="text-xl font-bold text-primary">
                          ${product.price.toLocaleString("es-CO")}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through ml-2">
                            ${product.originalPrice.toLocaleString("es-CO")}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      className="w-full mt-3 rounded-full bg-primary hover:bg-primary/90"
                      onClick={() => openWhatsApp(product.name)}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Pedir por WhatsApp
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90">
              <Link href="/peluches">
                Ver Todos los Peluches <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {content && <CityLocal city={city} content={content} />}

      {!content && (
      <>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Envíos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Envíos a {city.name}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Envío rápido y seguro a {city.name} y toda la región de {departmentText}, {countryText}.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Envío a {city.name}</h3>
              <p className="text-sm text-muted-foreground">Entrega rápida y segura</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Cobertura Local</h3>
              <p className="text-sm text-muted-foreground">Toda la región</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Personalización</h3>
              <p className="text-sm text-muted-foreground">Nombres y mensajes</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Atención WhatsApp</h3>
              <p className="text-sm text-muted-foreground">Respuesta rápida</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Ideas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ideas de regalos en {city.name}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Encuentra el regalo perfecto para cualquier ocasión en {city.name}.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:border-primary/20 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Para tu pareja</h3>
              <p className="text-muted-foreground mb-4">
                Peluches románticos y cojines con mensajes de amor para sorprender a esa persona especial en {city.name}.
              </p>
              <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90">
                <Link href="/san-valentin">Ver opciones <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:border-primary/20 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Gift className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Para cumpleaños</h3>
              <p className="text-muted-foreground mb-4">
                Peluches personalizados y cojines con frases especiales para cumpleaños inolvidables en {city.name}.
              </p>
              <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90">
                <Link href="/cumpleanos">Ver opciones <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:border-primary/20 transition-colors">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Para empresas</h3>
              <p className="text-muted-foreground mb-4">
                Peluches con logo y regalos corporativos para clientes y colaboradores en {city.name}.
              </p>
              <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90">
                <Link href="/empresas">Ver opciones <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      </>
      )}

      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para regalar en {city.name}?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Envíos a {city.name} y toda la región. Personaliza tu regalo y haz de cualquier fecha un momento inolvidable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90 font-semibold">
              <Link href="/contacto">
                Solicitar Cotización <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold"
              onClick={() => openWhatsApp(`Cotización ${city.name}`)}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {(content
              ? content.faqs.map((f) => ({ question: f.q, answer: f.a }))
              : [
              {
                question: `¿Hacen envíos a ${city.name}?`,
                answer: `Sí, realizamos envíos a ${city.name} y toda la región de ${departmentText}. El envío es gratis a partir de $500.000 pesos.`
              },
              {
                question: "¿Cuánto tiempo tarda la entrega?",
                answer: "El tiempo estimado es de 2 a 5 días hábiles, dependiendo de la ciudad y la transportadora."
              },
              {
                question: "¿Puedo personalizar mi regalo?",
                answer: "Sí, todos nuestros productos se pueden personalizar con nombres, fechas, mensajes o logos. Contáctanos para más detalles."
              },
              {
                question: "¿Puedo pedir factura?",
                answer: "Sí, emitimos factura electrónica para todos los pedidos. Solo necesitas proporcionar tus datos fiscales."
              },
              {
                question: "¿Cuál es el pedido mínimo?",
                answer: "Para regalos personalizados al detal no hay pedido mínimo. Para pedidos empresariales, el mínimo es de 100 unidades."
              }
            ]).map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-border overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-foreground hover:bg-muted/30 transition-colors">
                  {faq.question}
                  <svg className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-muted-foreground">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
            Explora Más Opciones
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Link href="/peluches" className="bg-white rounded-xl p-6 text-center border border-border hover:border-primary/20 transition-colors">
              <Gift className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground">Peluches</h3>
              <p className="text-sm text-muted-foreground">Ver todos</p>
            </Link>
            <Link href="/cojines" className="bg-white rounded-xl p-6 text-center border border-border hover:border-primary/20 transition-colors">
              <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground">Cojines</h3>
              <p className="text-sm text-muted-foreground">Ver todos</p>
            </Link>
            <Link href="/contacto" className="bg-white rounded-xl p-6 text-center border border-border hover:border-primary/20 transition-colors">
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground">Contacto</h3>
              <p className="text-sm text-muted-foreground">Cotizar</p>
            </Link>
            <Link href="/empresas" className="bg-white rounded-xl p-6 text-center border border-border hover:border-primary/20 transition-colors">
              <Truck className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground">Empresas</h3>
              <p className="text-sm text-muted-foreground">Regalos corporativos</p>
            </Link>
          </div>
        </div>
      </section>

      <CityExtra city={city} content={content} />

      <Footer />
      <WhatsAppModal isOpen={isWhatsAppOpen} onClose={() => setIsWhatsAppOpen(false)} message={whatsAppMessage} />
    </main>
  )
}

export function CityLocal({ city, content }: { city: City; content: CityContent }) {
  return (
    <>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Comprar peluches en {city.name}: cómo trabajamos
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            {content.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{content.zones.title}</h2>
              <ul className="flex flex-wrap gap-2 mb-4">
                {content.zones.items.map((zone) => (
                  <li
                    key={zone}
                    className="px-3 py-1.5 rounded-full bg-primary/5 text-sm text-foreground border border-border"
                  >
                    {zone}
                  </li>
                ))}
              </ul>
              {content.zones.note && (
                <p className="text-sm text-muted-foreground">{content.zones.note}</p>
              )}
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{content.delivery.title}</h2>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {content.delivery.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {content.delivery.note && (
                <p className="text-sm text-muted-foreground mt-4">{content.delivery.note}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
            Lo que más nos piden en {city.name}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {content.angles.map((angle) => (
              <div
                key={angle.title}
                className="bg-white rounded-2xl p-8 border border-border flex flex-col"
              >
                <h3 className="text-xl font-bold text-foreground mb-3">{angle.title}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{angle.text}</p>
                <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90">
                  <Link href={angle.href}>
                    {angle.cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild size="lg" variant="outline" className="rounded-full px-8">
              <Link href="/contacto">
                <MessageCircle className="mr-2 h-5 w-5" />
                Preguntar por un pedido en {city.name}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

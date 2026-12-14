import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Store, Rocket, TrendingUp, Users, Package, Truck, Shield, Clock, MessageCircle, MapPin, Phone } from "lucide-react"
import { WholesaleSection } from "@/components/wholesale-section"

export const metadata: Metadata = {
  title: { absolute: "Peluches al mayor desde 100 unidades | Colombia y Venezuela" },
  description: "Compra peluches al por mayor para tu tienda, floristería o empresa. Desde 100 unidades y margen de hasta 200%. Cotiza hoy por WhatsApp.",
  keywords: [
    "peluches al mayor",
    "venta al por mayor",
    "peluches mayorista",
    "peluches para distribuidores",
    "peluches mayoristas",
    "comprar al mayor",
    "peluches al por mayor colombia",
    "peluches al por mayor venezuela",
    "distribuidor peluches",
    "mayoreo peluches",
  ],
  authors: [{ name: "Fábrica de Peluches" }],
  creator: "Fábrica de Peluches",
  publisher: "Fábrica de Peluches",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/ventas-al-mayor",
    languages: {
      "es-co": "/ventas-al-mayor",
      "es-ve": "/ventas-al-mayor?country=ve",
      "x-default": "/ventas-al-mayor",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://www.fabricadepeluchesmundodisney.com/ventas-al-mayor",
    siteName: "Fábrica de Peluches",
    title: "Ventas al Mayor | Fábrica de Peluches",
    description: "Venta al por mayor de peluches, cojines y regalos. Margen de ganancia hasta 200%. Pedidos desde 100 unidades.",
    images: [
      {
        url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Ventas al Mayor - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ventas al Mayor | Fábrica de Peluches",
    description: "Venta al por mayor de peluches y regalos. Margen de ganancia hasta 200%.",
    images: ["https://www.fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
  canonical: "/ventas-al-mayor",
}

const wholesaleBenefits = [
  {
    icon: Store,
    title: "Surte Tu Negocio",
    description: "Una marca reconocida unida a tu negocio genera excelentes ganancias y beneficios para tus clientes.",
  },
  {
    icon: Rocket,
    title: "Inicia Tu Emprendimiento",
    description: "Somos la mejor opción para iniciar tu negocio con productos de alta calidad y demanda constante.",
  },
  {
    icon: TrendingUp,
    title: "Rentabilidad Garantizada",
    description: "Márgenes de ganancia atractivos y productos que se venden solos por su calidad y ternura.",
  },
  {
    icon: Users,
    title: "Soporte Continuo",
    description: "Te acompañamos en cada paso con asesoría personalizada y material de apoyo para tu negocio.",
  },
]

const wholesaleFeatures = [
  {
    icon: Package,
    title: "Catálogo Extensivo",
    description: "Más de 500 productos únicos: peluches, cojines, cervicales, llaveros y más.",
  },
  {
    icon: TrendingUp,
    title: "Precios Mayoristas",
    description: "Descuentos de hasta 50% en precios de fábrica. Sin intermediarios.",
  },
  {
    icon: Truck,
    title: "Envíos Nacionales",
    description: "Entregas a todo Colombia y Venezuela con las mejores transportadoras.",
  },
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Productos fabricados con materiales de alta calidad y certificados.",
  },
]

const contactInfo = [
  {
    icon: Phone,
    title: "Línea de Ventas Mayoristas",
    details: ["Colombia: +57 311 281 4787", "Venezuela: +58 422 178 2843"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["Cotizaciones rápidas por WhatsApp", "Atención 24/7 para distribuidores"],
  },
  {
    icon: MapPin,
    title: "Presencial",
    details: ["Cúcuta, San Antonio del Táchira, Rubio"],
  },
  {
    icon: Clock,
    title: "Horario",
    details: ["Lunes - Viernes: 8am - 5pm", "Sábados: 9am - 1pm"],
  },
]

export default function VentasAlMayorPage() {
  return (
    <>
      <main className="min-h-screen bg-background">
        <Header />

        <section className="relative h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden">
          <Image
            src="/images/fondo/4.webp"
            alt="Fábrica de Peluches - Ventas al Mayor"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-primary-foreground px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                Ventas al Mayor
              </h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90">
                Distribuye peluches gigantes, bonitos y tiernos con los mejores precios de fábrica.
                Margen de ganancia hasta 200%.
              </p>
            </div>
          </div>
        </section>

        <section id="beneficios" className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Beneficios
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                ¿Por Qué Elegir Nuestra Fábrica?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Con más de 15 años de experiencia en la fabricación de peluches, ofrecemos
                las mejores condiciones para que tu negocio crezca con productos de calidad.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {wholesaleBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-primary hover:shadow-lg transition-all text-center group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 md:p-12 text-white text-center">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Margen de Ganancia hasta 200%
                </h3>
                <p className="text-lg text-white/90 mb-6">
                  Nuestros precios mayoristas te permiten obtener ganancias significativas
                  en cada venta. Los peluches son productos de alta demanda todo el año.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-2xl font-bold">+500</p>
                    <p className="text-sm text-white/80">Productos</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-2xl font-bold">+200</p>
                    <p className="text-sm text-white/80">Distribuidores</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-2xl font-bold">24h</p>
                    <p className="text-sm text-white/80">Cotización</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="caracteristicas" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Características
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Todo lo que necesitas para vender
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wholesaleFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 text-center">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground text-center">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WholesaleSection />

        <section id="contacto-mayorista" className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Contacto
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Cotiza tu Pedido Mayorista
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Contacta a nuestro equipo de ventas mayoristas y obtén tu cotización en menos de 24 horas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {contactInfo.map((info) => (
                <div key={info.title} className="p-6 rounded-xl bg-card border border-border text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sm text-muted-foreground mb-1 break-words">
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/573112814787?text=Hola!%20Me%20interesa%20hacer%20un%20pedido%20al%20por%20mayor%20de%20peluches.%20%C2%BFPodemos%20cotizar?"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="rounded-full px-8 bg-green-600 hover:bg-green-700 text-white font-semibold">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Cotizar por WhatsApp
                </Button>
              </a>
              <Link href="/contacto">
                <Button size="lg" variant="outline" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
                  <Package className="h-5 w-5 mr-2" />
                  Solicitar Cotización Formal
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

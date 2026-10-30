import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Gift, Star, Calendar, MessageCircle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Regalos y Arreglos con Peluches | Fábrica de Peluches",
  description: "Arreglos y regalos con peluches para cumpleaños, aniversarios, Baby Shower y más. Combos de peluches con accesorios. Envíos a todo Colombia y Venezuela.",
  keywords: [
    "regalos con peluches",
    "arreglos con peluches",
    "regalos de cumpleaños",
    "regalos de aniversario",
    "baby shower regalos",
    "combos de peluches",
    "regalos tiernos",
    "arreglos personalizados",
    "regalos para ella",
    "regalos para él",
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
    canonical: "/regalos-y-arreglos",
    languages: {
      "es-co": "/regalos-y-arreglos",
      "es-ve": "/regalos-y-arreglos?country=ve",
      "x-default": "/regalos-y-arreglos",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://fabricadepeluchesmundodisney.com/regalos-y-arreglos",
    siteName: "Fábrica de Peluches",
    title: "Regalos y Arreglos con Peluches | Fábrica de Peluches",
    description: "Arreglos y regalos con peluches para cumpleaños, aniversarios, Baby Shower y más.",
    images: [
      {
        url: "https://fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Regalos y Arreglos con Peluches - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Regalos y Arreglos con Peluches | Fábrica de Peluches",
    description: "Arreglos y regalos con peluches para cumpleaños, aniversarios y Baby Shower.",
    images: ["https://fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
  canonical: "/regalos-y-arreglos",
}

const giftSets = [
  {
    id: 1,
    title: "Combo Cumpleaños Infantil",
    description: "Peluche de 60cm + Cojín corazón + Lata decorativa. El regalo ideal para que tu pequeño tenga un cumpleaños inolvidable.",
    price: 185000,
    image: "/images/arreglos/peluches/1.webp",
    tags: ["Cumpleaños", "Niños", "60cm"],
  },
  {
    id: 2,
    title: "Combo Amor y Amistad",
    description: "Peluche de 40cm + Cojín romántico + Lata con mensaje. Perfecto para celebrar el Amor y la Amistad con esa persona especial.",
    price: 125000,
    image: "/images/arreglos/peluches/2.webp",
    tags: ["Amor y Amistad", "Pareja", "40cm"],
  },
  {
    id: 3,
    title: "Combo Baby Shower",
    description: "Peluche tipo osito + Cojín de bienvenida + Lona de regalo. El set perfecto para celebrar la llegada del bebé.",
    price: 165000,
    image: "/images/arreglos/peluches/3.webp",
    tags: ["Baby Shower", "Bebé", "Suave"],
  },
  {
    id: 4,
    title: "Combo Aniversario",
    description: "Peluche grande 90cm + Cojín con frase + Lata premium. El regalo ideal para celebrar tu aniversario de forma especial.",
    price: 295000,
    image: "/images/arreglos/peluches/4.webp",
    tags: ["Aniversario", "Adulto", "90cm"],
  },
  {
    id: 5,
    title: "Combo Día de la Madre",
    description: "Peluche + Cojín personalizado + Lata decorativa. Celebración perfecta para la date del Madre.",
    price: 145000,
    image: "/images/arreglos/peluches/5.webp",
    tags: ["Día de la Madre", "Premium", "Personalizable"],
  },
  {
    id: 6,
    title: "Combo Día de la Bufanda",
    description: "Peluche + Cojín + Lata + Llavero temático. Un kit completo para regalar con mucha personalidad.",
    price: 135000,
    image: "/images/arreglos/peluches/6.webp",
    tags: ["Kit Completo", "Personalizable", "40cm"],
  },
]

const occasions = [
  {
    title: "Cumpleaños",
    description: "Regalos especiales para que su día sea inolvidable",
    icon: "🎂",
    href: "/cumpleanos",
  },
  {
    title: "Aniversario",
    description: "Detalles románticos para celebrar el amor",
    icon: "💖",
    href: "/aniversario",
  },
  {
    title: "Baby Shower",
    description: "Regalos tiernos para la llegada del bebé",
    icon: "👶",
    href: "/baby-shower",
  },
  {
    title: "Amor y Amistad",
    description: "Detalles para celebrar el 19 de septiembre",
    icon: "🌹",
    href: "/amor-y-amistad",
  },
  {
    title: "Día de la Madre",
    description: "Regalos especiales para mamá",
    icon: "🌷",
    href: "/dia-de-la-madre",
  },
  {
    title: "Día del Niño",
    description: "Peluches y regalos para los peques",
    icon: "🧸",
    href: "/dia-del-nino",
  },
]

export default function RegalosYArreglosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="relative h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden">
        <Image
          src="/images/fondo/1.webp"
          alt="Regalos y Arreglos con Peluches"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-primary-foreground px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Regalos y Arreglos con Peluches
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Combos ideal para cumpleaños, aniversarios, baby shower y más.
              Peluches + cojines + latas = el regalo perfecto.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Combos Especiales
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nuestros Arreglos Más Populares
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Preparamos combos con la combinación perfecta de peluches, cojines y latas
              para cada ocasión. Envíos a todo Colombia y Venezuela.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {giftSets.map((gift) => (
              <div
                key={gift.id}
                className="group bg-card rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border flex flex-col overflow-hidden"
              >
                <div className="relative aspect-square bg-gray-50 overflow-hidden">
                  <Image
                    src={gift.image}
                    alt={gift.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {gift.tags.map((tag) => (
                      <span key={tag} className="bg-primary/90 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {gift.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {gift.description}
                  </p>
                   <div className="text-xl font-bold text-primary mb-4">
                    {new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(gift.price)}
                  </div>
                  <a
                    href={`https://wa.me/573112814787?text=${encodeURIComponent(`Hola! Me interesa el combo "${gift.title}". Precio: ${gift.price}. ¿Pueden personalizarlo?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Cotizar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Por Ocasión
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Regalos por Occasión
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cada ocasión merece un regalo especial. Explora nuestras colecciones
              organizadas por fecha y celebración.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {occasions.map((occasion) => (
              <Link
                key={occasion.title}
                href={occasion.href}
                className="group bg-card rounded-xl p-6 border border-border hover:border-primary hover:shadow-lg transition-all flex items-center gap-4"
              >
                <div className="text-3xl">{occasion.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {occasion.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {occasion.description}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Personalización
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  Regalos Personalizados con Nombre
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Agrega el nombre de la persona, una fecha especial o un mensaje único a tu
                  arreglo. Cada detalle se convierte en un recuerdo inolvidable.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-muted/30 border border-border">
                  <Gift className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold text-foreground mb-1">Diseño Único</h3>
                  <p className="text-sm text-muted-foreground">
                    Cada arreglo es creado exclusivamente para la ocasión y persona.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30 border border-border">
                  <Calendar className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold text-foreground mb-1">Entrega Puntual</h3>
                  <p className="text-sm text-muted-foreground">
                    Recibe tu regalo a tiempo para la fecha especial.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/573112814787"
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
                    <Gift className="h-5 w-5 mr-2" />
                    Solicitar Arreglo
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/arreglos/peluches/1.webp"
                  alt="Arreglo con peluches"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-border max-w-xs">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                </div>
                <p className="font-semibold text-foreground mb-1">4.9/5 Calificación</p>
                <p className="text-sm text-muted-foreground">
                  Más de 500 clientes satisfechos con nuestros arreglos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

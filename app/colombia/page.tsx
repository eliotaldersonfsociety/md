import type { Metadata } from "next"
import ColombiaClient from "./colombia-client"

export const metadata: Metadata = {
  title: { absolute: "Peluches y Regalos Personalizados en Colombia" },
  description: "Peluches personalizados, cojines y regalos únicos en Colombia. Envíos a Bogotá, Medellín, Cali, Barranquilla y todas las ciudades. Pedidos al por mayor y detal.",
  keywords: [
    "peluches en Colombia",
    "regalos personalizados en Colombia",
    "peluches personalizados Colombia",
    "cojines en Colombia",
    "regalos en Colombia",
    "envío a todo Colombia",
    "peluches Bogotá",
    "peluches Medellín",
    "peluches Cali",
    "peluches Barranquilla",
    "regalos por mayor Colombia",
    "regalos al detal Colombia",
    "empresas Colombia",
    "Día del Amor y la Amistad Colombia",
    "San Valentín Colombia",
    "Día de la Madre Colombia",
    "Día del Niño Colombia",
    "Navidad Colombia",
    "cumpleaños Colombia",
    "aniversario Colombia",
    "baby shower Colombia",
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
    canonical: "/colombia",
    languages: {
      "es-co": "/colombia",
      "es-ve": "/colombia?country=ve",
      "x-default": "/colombia",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://www.fabricadepeluchesmundodisney.com/colombia",
    siteName: "Fábrica de Peluches",
    title: "Peluches y Regalos Personalizados en Colombia | Fábrica de Peluches",
    description: "Peluches personalizados, cojines y regalos únicos en Colombia. Envíos a Bogotá, Medellín, Cali, Barranquilla y todas las ciudades.",
    images: [
      {
        url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Peluches y regalos personalizados en Colombia - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches y Regalos Personalizados en Colombia | Fábrica de Peluches",
    description: "Peluches personalizados, cojines y regalos únicos en Colombia. Envíos a todas las ciudades.",
    images: ["https://www.fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
}

export default function ColombiaPage() {
  return <ColombiaClient />
}

import type { Metadata } from "next"
import ArreglosFloralesClient from "./arreglos-florales-client"

export const metadata: Metadata = {
  title: "Complementos para Arreglos Florales | Peluches y Regalos para Flores | Fábrica de Peluches",
  description: "Peluches, cojines y regalos únicos para complementar tus arreglos florales. Ideas originales para regalar junto a flores en Colombia y Venezuela.",
  keywords: [
    "complementos para arreglos florales",
    "qué agregar a un arreglo floral",
    "peluches para arreglos florales",
    "regalos para acompañar flores",
    "detalles para arreglos florales",
    "arreglos florales con peluches",
    "flores con peluches",
    "regalos para cumpleaños con flores",
    "regalos para aniversario con flores",
    "complementos para flores",
    "arreglos florales Bogotá",
    "arreglos florales Medellín",
    "arreglos florales Cali",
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
    canonical: "/arreglos-florales",
    languages: {
      "es-co": "/arreglos-florales",
      "es-ve": "/arreglos-florales?country=ve",
      "x-default": "/arreglos-florales",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://fabricadepeluchesmundodisney.com/arreglos-florales",
    siteName: "Fábrica de Peluches",
    title: "Complementos para Arreglos Florales | Peluches y Regalos | Fábrica de Peluches",
    description: "Peluches, cojines y regalos únicos para complementar tus arreglos florales. Ideas originales para regalar junto a flores.",
    images: [
      {
        url: "https://fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Complementos para arreglos florales - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Complementos para Arreglos Florales | Fábrica de Peluches",
    description: "Peluches y regalos únicos para complementar tus arreglos florales.",
    images: ["https://fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
}

export default function ArreglosFloralesPage() {
  return <ArreglosFloralesClient />
}

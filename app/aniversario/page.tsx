import type { Metadata } from "next"
import AniversarioClient from "./aniversario-client"

export const metadata: Metadata = {
  title: "Regalos para Aniversario | Peluches y Regalos Personalizados | Fábrica de Peluches",
  description: "Peluches personalizados y regalos románticos para aniversario de pareja. Ideas únicas para celebrar tu relación. Envíos a Colombia y Venezuela.",
  keywords: [
    "regalos para aniversario",
    "peluches para aniversario",
    "regalos para aniversario de pareja",
    "peluches personalizados para aniversario",
    "aniversario Colombia",
    "aniversario Venezuela",
    "ideas de regalos para aniversario",
    "regalos románticos para aniversario",
    "detalles para aniversario",
    "regalos originales para aniversario",
    "cojines para aniversario",
    "peluches para mi novio aniversario",
    "peluches para mi novia aniversario",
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
    canonical: "/aniversario",
    languages: {
      "es-co": "/aniversario",
      "es-ve": "/aniversario?country=ve",
      "x-default": "/aniversario",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://fabricadepeluchesmundodisney.com/aniversario",
    siteName: "Fábrica de Peluches",
    title: "Regalos para Aniversario | Peluches y Regalos Personalizados | Fábrica de Peluches",
    description: "Peluches personalizados y regalos románticos para aniversario de pareja. Ideas únicas para celebrar tu relación.",
    images: [
      {
        url: "https://fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Regalos para aniversario - Fábrica de Peluches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Regalos para Aniversario | Fábrica de Peluches",
    description: "Peluches personalizados y regalos románticos para aniversario. Envíos a Colombia y Venezuela.",
    images: ["https://fabricadepeluchesmundodisney.com/images/logo.webp"],
  },
}

export default function AniversarioPage() {
  return <AniversarioClient />
}

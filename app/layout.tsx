import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/context/cart-context'
import { RatingProvider } from '@/context/rating-context'
import { Toaster } from 'sonner'
import { JsonLd, organizationSchema, webSiteSchema, storeSchema } from '@/components/json-ld'
import { GoogleTagManager } from '@/components/google-tag-manager'
import { HeadResources } from './head-resources'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  weight: ['400', '500', '600'],
  variable: '--font-inter'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ['600', '700'],
  variable: '--font-jakarta'
});

export const metadata: Metadata = {
  // 1. Dominio preferido (con www, el que sirve el sitio) como base de todo el sitio
  metadataBase: new URL("https://www.fabricadepeluchesmundodisney.com"),
  
  title: {
    default: "Peluches Gigantes con Envío a Venezuela",
    template: "%s | Fábrica de Peluches Mundo Disney",
  },
  description: "Fábrica de peluches gigantes, bonitos y tiernos en Colombia y Venezuela. Venta al por mayor y detalle para empresas, colegios, eventos y regalos. ¡Cotiza tu pedido!",
  authors: [{ name: "Fábrica de Peluches Mundo Disney" }],
  creator: "Fábrica de Peluches Mundo Disney",
  publisher: "Fábrica de Peluches Mundo Disney",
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

  // 2. Definición limpia de canónicas e idiomas (combinado dinámicamente con metadataBase)
  alternates: {
    canonical: "./", // Genera la URL canónica dinámica exacta para cada página interna
    languages: {
      "es-co": "https://www.fabricadepeluchesmundodisney.com",
      "es-ve": "https://www.fabricadepeluchesmundodisney.com?country=ve",
      "x-default": "https://www.fabricadepeluchesmundodisney.com",
    },
  },
  
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["es_VE"],
    url: "https://www.fabricadepeluchesmundodisney.com",
    siteName: "Fábrica de Peluches Mundo Disney",
    title: "Peluches Gigantes con Envío a Venezuela",
    description: "Fábrica de peluches gigantes, bonitos y tiernos. Envíos a todo Colombia y Venezuela. Peluches para regalar, arreglos y ventas al por mayor.",
    images: [
      {
        url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "Fábrica de Peluches Mundo Disney - Peluches y regalos personalizados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peluches Gigantes con Envío a Venezuela",
    description: "Fábrica de peluches gigantes, bonitos y tiernos en Colombia y Venezuela. Venta al por mayor y detalle para empresas, colegios, eventos y regalos. ¡Cotiza tu pedido!",
    images: ["/images/logo.webp"],
  },
  verification: {
    google: "mOYPT4fAItFAfp7sgZDi7a9n1QxN2FF09bQM3gKcvO0",
  },
  icons: {
    icon: "/images/favicon/1.png",
    apple: "/images/favicon/1.png",
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} antialiased`}>
        <GoogleTagManager />
        <HeadResources />
        <CartProvider>
          <RatingProvider>
            {children}
          </RatingProvider>
        </CartProvider>
        <Toaster position="top-center" richColors closeButton />
        <Analytics />
        <JsonLd data={organizationSchema} />
        <JsonLd data={webSiteSchema} />
        <JsonLd data={storeSchema} />
      </body>
    </html>
  )
}

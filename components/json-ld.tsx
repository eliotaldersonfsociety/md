export function JsonLd({ data }: { data: Record<string, any> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fábrica de Peluches",
  description: "Fábrica de peluches, cojines, cervicales, llaveros y regalos. Envíos a Colombia y Venezuela.",
  url: "https://www.fabricadepeluchesmundodisney.com",
  logo: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
  sameAs: [
    "https://www.facebook.com/streetachira",
    "https://www.instagram.com/fabricadepeluchesmundodisney",
    "https://www.tiktok.com/@fabricamundodisney",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+57 311 281 4787",
      contactType: "customer service",
      areaServed: "CO",
      availableLanguage: ["Spanish"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+58 422 178 2843",
      contactType: "customer service",
      areaServed: "VE",
      availableLanguage: ["Spanish"],
    },
  ],
}

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Fábrica de Peluches",
  url: "https://www.fabricadepeluchesmundodisney.com",
  description: "Fábrica de peluches, cojines, cervicales, llaveros y regalos.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://www.fabricadepeluchesmundodisney.com/?s={search_term_string}",
    "query-input": "required name=search_term_string",
  },
}

const SITE = "https://www.fabricadepeluchesmundodisney.com"

function toAbsolute(url: string) {
  if (!url) return `${SITE}/images/logo.webp`
  return url.startsWith("http") ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`
}

export function productSchema(product: {
  name: string
  image: string
  images?: string[]
  description: string
  price: number
  currency?: string
  availability?: string
  brand?: string
  url?: string
  sku?: string
  variants?: Array<{ label: string; price: number }>
}) {
  const currency = product.currency || "COP"
  const availability = product.availability || "https://schema.org/InStock"
  const url = product.url || SITE
  const images = [product.image, ...(product.images || [])].filter(Boolean).map(toAbsolute)
  const variants = (product.variants || []).filter((v) => v && v.price > 0)
  const offers =
    variants.length > 1
      ? {
          "@type": "AggregateOffer",
          priceCurrency: currency,
          lowPrice: Math.min(...variants.map((v) => v.price)),
          highPrice: Math.max(...variants.map((v) => v.price)),
          offerCount: variants.length,
          availability,
          url,
          offers: variants.map((v) => ({
            "@type": "Offer",
            name: v.label,
            price: v.price,
            priceCurrency: currency,
            availability,
            url,
          })),
        }
      : {
          "@type": "Offer",
          price: variants[0]?.price ?? product.price,
          priceCurrency: currency,
          availability,
          url,
        }
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: Array.from(new Set(images)),
    description: product.description,
    ...(product.sku ? { sku: product.sku } : {}),
    brand: {
      "@type": "Brand",
      name: product.brand || "Fábrica de Peluches Mundo Disney",
    },
    offers,
  }
}

// Negocio local. No incluye dirección ni formas de pago hasta que el dueño las confirme.
export const storeSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Fábrica de Peluches Mundo Disney",
  url: SITE,
  image: `${SITE}/images/logo.webp`,
  currenciesAccepted: "COP, USD, VES",
  areaServed: [
    { "@type": "Country", name: "Venezuela" },
    { "@type": "Country", name: "Colombia" },
  ],
  sameAs: [
    "https://www.facebook.com/streetachira",
    "https://www.instagram.com/fabricadepeluchesmundodisney",
    "https://www.tiktok.com/@fabricamundodisney",
  ],
}

export function faqSchema(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  }
}

export function itemListSchema(items: Array<{ url: string; name?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: it.url.startsWith("http") ? it.url : `${SITE}${it.url}`,
      ...(it.name ? { name: it.name } : {}),
    })),
  }
}

export function breadcrumbSchema(items: Array<{ name: string; item: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  }
}

export function articleSchema(article: {
  title: string
  description: string
  image: string
  date: string
  author: string
  url: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Fábrica de Peluches",
      logo: {
        "@type": "ImageObject",
        url: "https://www.fabricadepeluchesmundodisney.com/images/logo.webp",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  }
}

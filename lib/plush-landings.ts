import { SIZE_LADDER } from "@/lib/catalog-config"
export interface PlushSize {
  label: string
  cm: number
  price: number
  usd?: number
  originalPrice?: number
}

export interface PlushLifestyleImage {
  src: string
  alt: string
  caption: string
}

export interface PlushLanding {
  slug: string
  productSlug: string
  name: string
  shortName: string
  noun?: string
  badge?: string
  tagline: string
  exclusive: { headline: string; text: string; points: { title: string; text: string }[] }
  heroImage: string
  heroImageAlt: string
  intro: string[]
  sizes: PlushSize[]
  sizeNote: string
  sizeHelp: string
  includes: { title: string; text: string; icon: "gift" | "package" | "sparkles" | "heart" }[]
  materials: { title: string; text: string }[]
  lifestyle: PlushLifestyleImage[]
  workshop?: { src: string; alt: string }
  lifestyleNote: string
  forWhom: { title: string; text: string; href: string }[]
  care: string[]
  faq: { q: string; a: string }[]
  seo: { title: string; description: string }
  keywords: string[]
}

// Precios y tamaños tomados de la ficha de cada producto en la tienda.
// Textos y materiales: los mismos que ya usa la ficha del producto.
export const plushLandings: PlushLanding[] = [
  {
    slug: "mimi-gata",
    productSlug: "peluche-mimi-gata",
    name: "Peluche Mimi Gata",
    shortName: "Mimi Gata",
    badge: "La más pedida",
    tagline: "Gatita verde de felpa, con moño lila y zapaticos rosados.",
    exclusive: {
      headline: "Un personaje que solo se hace aquí",
      text: "La Mimi nació en nuestro taller. No es un personaje licenciado: es diseño propio, y por eso no la encuentras en otra tienda.",
      points: [
        {
          title: "Diseño propio",
          text: "El personaje, la cara, la ropa y los colores son nuestros. No es un peluche de marca licenciada.",
        },
        {
          title: "Hecho en el taller",
          text: "Lo cosemos y lo rellenamos nosotros, con felpa hipoalergénica y relleno antialérgico.",
        },
        {
          title: "No está en otras tiendas",
          text: "Nadie más lo vende. Si la quieres, se pide directo a la fábrica.",
        },
      ],
    },
    heroImage: "/images/arreglos/peluches/2.webp",
    heroImageAlt: "Peluche Mimi Gata, gatita de felpa verde con moño lila",
    intro: [
      "La Mimi es un personaje nuestro. No es un peluche licenciado ni una copia de una marca conocida: lo diseñamos y lo fabricamos nosotros, y no lo vas a encontrar en otras tiendas.",
      "Es una gatita de felpa verde limón, con ojos grandes, pestañas largas, moño lila en la oreja y hocico bordado. Viene vestida con camisa estampada, pantalón y zapaticos rosados, igual que en las fotos.",
      "La hacemos en tres tamaños: 40 cm para llevar de regalo, 60 cm para abrazar y 1 metro para el regalo grande. Es de las que más se piden para cumpleaños, para sorprender a la pareja y para regalar a una niña.",
    ],
    sizes: [
      { label: "40 cm", cm: 40, price: 45000, usd: SIZE_LADDER.s40.usd },
      { label: "60 cm", cm: 60, price: 65000, usd: SIZE_LADDER.s60.usd },
      { label: "1 metro", cm: 100, price: 115000, usd: SIZE_LADDER.oneMeter.usd },
    ],
    sizeNote:
      "Precios en pesos colombianos si compras desde Colombia y en dólares si compras desde fuera del país. Si tienes dudas, te confirmamos el valor por WhatsApp.",
    sizeHelp:
      "El de 40 cm es el que mejor carga un niño. El de 60 cm es para abrazar en la cama. El de 1 metro es el regalo grande, el que se ve apenas se abre la puerta.",
    includes: [
      {
        title: "El peluche",
        text: "La Mimi con su camisa, su pantalón y sus zapaticos, en el tamaño que elijas.",
        icon: "gift",
      },
      {
        title: "Presentación de regalo",
        text: "Llega en bolsa transparente con lazo, lista para entregar sin envolverla otra vez.",
        icon: "package",
      },
      {
        title: "Globo con mensaje",
        text: "Globo metalizado con mensaje (feliz día, te amo, cumpleaños). Se agrega según la ocasión que pidas.",
        icon: "sparkles",
      },
      {
        title: "Personalización",
        text: "Si quieres mensaje, lazo o tarjeta, nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      {
        title: "Felpa hipoalergénica",
        text: "La tela es felpa suave al tacto, hipoalergénica y de la que no se destiñe con el uso.",
      },
      {
        title: "Relleno antialérgico",
        text: "Lleva relleno antialérgico blando, el mismo de toda nuestra línea de peluches.",
      },
      {
        title: "Ojos y hocico",
        text: "Ojos grandes con pestañas y hocico bordado, como se ve en la foto del producto.",
      },
      {
        title: "Ropa del peluche",
        text: "Camisa estampada, pantalón y zapaticos tal como aparecen en las fotos: no es ropa aparte.",
      },
      {
        title: "Lavable",
        text: "Se puede lavar a máquina; las telas son hipoalergénicas y no se destiñen.",
      },
    ],
    workshop: { src: "/images/peluches/landing/mimi-gata-taller.webp", alt: "Taller de confección con peluches Mimi Gata" },
    lifestyle: [
      {
        src: "/images/peluches/landing/mimi-gata-ella.webp",
        alt: "Mujer joven con el Peluche Mimi Gata en las manos",
        caption: "Para ella",
      },
      {
        src: "/images/peluches/landing/mimi-gata-pareja.webp",
        alt: "Pareja joven con el Peluche Mimi Gata en el sofá",
        caption: "En pareja",
      },
      {
        src: "/images/peluches/landing/mimi-gata-ninos.webp",
        alt: "Niña abrazando el Peluche Mimi Gata en su habitación",
        caption: "Para los niños",
      },
    ],
    lifestyleNote:
      "Fotos de catálogo de la línea Mimi Gata. El peluche es el mismo que ves en las fotos del producto; el tamaño de referencia es el de 40 a 60 cm.",
    forWhom: [
      {
        title: "Cumpleaños",
        text: "Un regalo que se ve grande apenas se abre la bolsa.",
        href: "/cumpleanos",
      },
      {
        title: "Aniversario o San Valentín",
        text: "Con globo y mensaje, para acompañar la sorpresa.",
        href: "/aniversario",
      },
      {
        title: "Baby shower",
        text: "Suave y lavable, para dejarla en la cuna o en la sala.",
        href: "/baby-shower",
      },
    ],
    care: [
      "Se puede lavar a máquina. Te recomendamos ciclo suave y meterla en una funda para que no se maltrate.",
      "Sécala a la sombra, no al sol directo, para que el color se mantenga.",
      "No la metas a la secadora caliente ni la planches.",
    ],
    faq: [
      {
        q: "¿Es un peluche original o de marca licenciada?",
        a: "Es original de la fábrica: un personaje que diseñamos y fabricamos nosotros. No es licenciado y no se vende en otras tiendas.",
      },
      {
        q: "¿Cuánto cuesta el Peluche Mimi Gata?",
        a: "40 cm 45.000 pesos (12 USD), 60 cm 65.000 pesos (18 USD) y 1 metro 115.000 pesos (28 USD). En Colombia el precio se muestra en pesos y fuera de Colombia en dólares.",
      },
      {
        q: "¿Qué tamaño elijo, 40 cm o 60 cm?",
        a: "El de 40 cm es el más cómodo para un niño pequeño y para llevar de regalo. El de 60 cm se abraza completo. El de 1 metro es el regalo grande, para una ocasión que se recuerde.",
      },
      {
        q: "¿De qué está hecha la Mimi?",
        a: "Felpa hipoalergénica con relleno antialérgico. La tela no se destiñe y el peluche se puede lavar a máquina.",
      },
      {
        q: "¿Hacen envíos a Colombia y Venezuela?",
        a: "Sí. En Colombia enviamos por Interrapidísimo y Servientrega; en Venezuela por MRW, Zoom y Tealca. El envío se cotiza según la ciudad.",
      },
      {
        q: "¿Puedo pedirla al por mayor?",
        a: "Sí, hay precios al por mayor para pedidos desde 100 unidades. Escríbenos por WhatsApp y te pasamos la cotización.",
      },
      {
        q: "¿Se puede personalizar?",
        a: "Podemos agregar mensaje, lazo o tarjeta. Cuéntanos qué necesitas y te confirmamos qué se puede hacer con el tamaño que elijas.",
      },
    ],
    seo: {
      title: "Peluche Mimi Gata: tamaños, precios y fotos",
      description:
        "Peluche Mimi Gata de diseño propio: 40 cm y 60 cm, con globo y presentación de regalo. Fotos reales, materiales y precios. Envíos a Colombia y Venezuela.",
    },
    keywords: [
      "peluche mimi gata",
      "peluche gato verde",
      "peluche para niña",
      "peluche 60 cm",
      "peluche con globo",
      "peluche al por mayor",
    ],
  },
  {
    slug: "milo-gato",
    productSlug: "peluche-milo-gato",
    name: "Peluche Milo Gato",
    shortName: "Milo Gato",
    tagline: "Gato lila con camisa estampada, pantalón rosado y zapatillas.",
    exclusive: {
      headline: "Un personaje que solo se hace aquí",
      text: "El Milo salió de nuestro taller. No es un personaje licenciado: es diseño propio, y por eso no lo encuentras en otra tienda.",
      points: [
        {
          title: "Diseño propio",
          text: "El personaje, la cara, la ropa y los colores son nuestros. No es un peluche de marca licenciada.",
        },
        {
          title: "Hecho en el taller",
          text: "Lo cosemos y lo rellenamos nosotros, con felpa hipoalergénica y relleno antialérgico.",
        },
        {
          title: "No está en otras tiendas",
          text: "Nadie más lo vende. Si lo quieres, se pide directo a la fábrica.",
        },
      ],
    },
    heroImage: "/images/arreglos/peluches/1.webp",
    heroImageAlt: "Peluche Milo Gato, gato de felpa lila con pantalón rosado",
    intro: [
      "El Milo es un personaje nuestro. No es un peluche licenciado ni una copia de una marca conocida: lo diseñamos y lo fabricamos nosotros, y no lo vas a encontrar en otras tiendas.",
      "Es un gato de felpa lila, con ojos grandes y pestañas, camisa estampada con gatitos, pantalón rosado y zapatillas lilas con suela rosada. Es el mismo que aparece en la foto, con la ropa puesta.",
      "Lo hacemos en 40 cm, en 60 cm y en 1 metro. Por el color y por la ropa, es de los que más se piden para regalar a un niño y para acompañar una sorpresa de pareja.",
    ],
    sizes: [
      { label: "40 cm", cm: 40, price: 45000, usd: SIZE_LADDER.s40.usd },
      { label: "60 cm", cm: 60, price: 65000, usd: SIZE_LADDER.s60.usd },
      { label: "1 metro", cm: 100, price: 115000, usd: SIZE_LADDER.oneMeter.usd },
    ],
    sizeNote:
      "Precios en pesos colombianos si compras desde Colombia y en dólares si compras desde fuera del país. Si tienes dudas, te confirmamos el valor por WhatsApp.",
    sizeHelp:
      "El de 40 cm queda perfecto en las manos de un niño. El de 60 cm es el que se lleva abrazado. El de 1 metro es el que impresiona al abrir el regalo.",
    includes: [
      {
        title: "El peluche",
        text: "El Milo con su camisa estampada, su pantalón y sus zapatillas, en el tamaño que elijas.",
        icon: "gift",
      },
      {
        title: "Presentación de regalo",
        text: "Va en bolsa transparente con lazo, como se ve en la foto del producto.",
        icon: "package",
      },
      {
        title: "Globo con mensaje",
        text: "Globo metalizado con mensaje. Se elige según la ocasión: cumpleaños, feliz día o amor.",
        icon: "sparkles",
      },
      {
        title: "Personalización",
        text: "Mensaje, lazo o tarjeta: nos dices qué quieres y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      {
        title: "Felpa hipoalergénica",
        text: "Felpa suave, hipoalergénica, de la que no se destiñe con el uso ni con el lavado.",
      },
      {
        title: "Relleno antialérgico",
        text: "Relleno antialérgico blando, el mismo de toda la línea de peluches.",
      },
      {
        title: "Ojos y hocico",
        text: "Ojos grandes con pestañas y hocico bordado, igual que en la foto del producto.",
      },
      {
        title: "Ropa del peluche",
        text: "Camisa con estampado de gatitos, pantalón rosado y zapatillas lilas, puestas como se ven en las fotos.",
      },
      {
        title: "Lavable",
        text: "Se puede lavar a máquina; la tela es hipoalergénica y no se destiñe.",
      },
    ],
    workshop: { src: "/images/peluches/landing/milo-gato-taller.webp", alt: "Taller de confección con peluches Milo Gato" },
    lifestyle: [
      {
        src: "/images/peluches/landing/milo-gato-ella.webp",
        alt: "Mujer joven abrazando el Peluche Milo Gato en la cama",
        caption: "Para ella",
      },
      {
        src: "/images/peluches/landing/milo-gato-pareja.webp",
        alt: "Pareja joven con el Peluche Milo Gato en la sala",
        caption: "En pareja",
      },
      {
        src: "/images/peluches/landing/milo-gato-ninos.webp",
        alt: "Niño sentado en una alfombra con el Peluche Milo Gato",
        caption: "Para los niños",
      },
    ],
    lifestyleNote:
      "Fotos de catálogo de la línea Milo Gato. El peluche es el mismo que ves en las fotos del producto; el tamaño de referencia es el de 40 a 60 cm.",
    forWhom: [
      {
        title: "Cumpleaños",
        text: "Con globo y lazo, para entregarlo listo.",
        href: "/cumpleanos",
      },
      {
        title: "Aniversario o San Valentín",
        text: "El de 60 cm es el que se abraza.",
        href: "/aniversario",
      },
      {
        title: "Día del niño",
        text: "Color y ropa que llaman la atención de los más chicos.",
        href: "/dia-del-nino",
      },
    ],
    care: [
      "Se puede lavar a máquina. Te recomendamos ciclo suave y meterlo en una funda.",
      "Sécalo a la sombra para que el lila y el rosado se mantengan.",
      "No lo metas a la secadora caliente ni lo planches.",
    ],
    faq: [
      {
        q: "¿Es un peluche original o de marca licenciada?",
        a: "Es original de la fábrica: un personaje que diseñamos y fabricamos nosotros. No es licenciado y no se vende en otras tiendas.",
      },
      {
        q: "¿Cuánto cuesta el Peluche Milo Gato?",
        a: "40 cm 45.000 pesos (12 USD), 60 cm 65.000 pesos (18 USD) y 1 metro 115.000 pesos (28 USD). En Colombia el precio se muestra en pesos y fuera de Colombia en dólares.",
      },
      {
        q: "¿Qué tamaño elijo, 40 cm o 60 cm?",
        a: "El de 40 cm es el que un niño puede cargar solo. El de 60 cm es para abrazar completo. El de 1 metro es el que se ve apenas se abre el regalo.",
      },
      {
        q: "¿De qué está hecho el Milo?",
        a: "Felpa hipoalergénica con relleno antialérgico. La tela no se destiñe y el peluche se puede lavar a máquina.",
      },
      {
        q: "¿Hacen envíos a Colombia y Venezuela?",
        a: "Sí. En Colombia por Interrapidísimo y Servientrega; en Venezuela por MRW, Zoom y Tealca. El envío se cotiza según la ciudad.",
      },
      {
        q: "¿Puedo pedirlo al por mayor?",
        a: "Sí, hay precios al por mayor para pedidos desde 100 unidades. Escríbenos por WhatsApp y te pasamos la cotización.",
      },
      {
        q: "¿Se puede personalizar?",
        a: "Podemos agregar mensaje, lazo o tarjeta. Cuéntanos qué necesitas y te confirmamos qué se puede hacer con el tamaño que elijas.",
      },
    ],
    seo: {
      title: "Peluche Milo Gato: tamaños, precios y fotos",
      description:
        "Peluche Milo Gato de diseño propio: 40 cm y 60 cm, con globo y presentación de regalo. Fotos reales, materiales y precios. Envíos a Colombia y Venezuela.",
    },
    keywords: [
      "peluche milo gato",
      "peluche gato lila",
      "peluche para niño",
      "peluche 60 cm",
      "peluche con globo",
      "peluche al por mayor",
    ],
  },
  {
    slug: "bubu-mono",
    productSlug: "peluche-bubu-mono",
    name: "Peluche Bubu Mono",
    shortName: "Bubu Mono",
    tagline: "Personaje de felpa con pelo rubio, camisa de lunares y zapatos morados.",
    exclusive: {
      headline: "Un personaje que solo se hace aquí",
      text: "El Bubu es de los personajes que creamos nosotros. No es licenciado: es diseño propio, y por eso no lo encuentras en otra tienda.",
      points: [
        {
          title: "Diseño propio",
          text: "El personaje, la cara, la ropa y los colores son nuestros. No es un peluche de marca licenciada.",
        },
        {
          title: "Hecho en el taller",
          text: "Lo cosemos y lo rellenamos nosotros, con felpa hipoalergénica y relleno antialérgico.",
        },
        {
          title: "No está en otras tiendas",
          text: "Nadie más lo vende. Si lo quieres, se pide directo a la fábrica.",
        },
      ],
    },
    heroImage: "/images/arreglos/peluches/3.webp",
    heroImageAlt: "Peluche Bubu Mono, personaje de felpa con camisa morada y pantalón amarillo",
    intro: [
      "El Bubu es un personaje nuestro. No es un peluche licenciado ni una copia de una marca conocida: lo diseñamos y lo fabricamos nosotros, y no lo vas a encontrar en otras tiendas.",
      "Es un personaje de felpa con ojos grandes, pelo rubio con mechones, hocico en tela suave, camisa morada de lunares, pantalón amarillo y zapatos morados y amarillos. Es el que más se sale de lo común, y por eso gusta tanto.",
      "Está en 40 cm, en 60 cm y en 1 metro. Funciona para un niño, para una pareja que quiere algo distinto y para el que ya tiene osos y conejos en casa.",
    ],
    sizes: [
      { label: "40 cm", cm: 40, price: 45000, usd: SIZE_LADDER.s40.usd },
      { label: "60 cm", cm: 60, price: 65000, usd: SIZE_LADDER.s60.usd },
      { label: "1 metro", cm: 100, price: 115000, usd: SIZE_LADDER.oneMeter.usd },
    ],
    sizeNote:
      "Precios en pesos colombianos si compras desde Colombia y en dólares si compras desde fuera del país. Si tienes dudas, te confirmamos el valor por WhatsApp.",
    sizeHelp:
      "Para un niño de 4 a 8 años, el de 40 cm es el que puede cargar. El de 60 cm es para dejarlo sentado en la cama. El de 1 metro ocupa una silla completa.",
    includes: [
      {
        title: "El peluche",
        text: "El Bubu con su camisa de lunares, su pantalón y sus zapatos, en el tamaño que elijas.",
        icon: "gift",
      },
      {
        title: "Presentación de regalo",
        text: "Llega en bolsa transparente con lazo, como se ve en la foto del producto.",
        icon: "package",
      },
      {
        title: "Globo con mensaje",
        text: "Globo metalizado con mensaje, como el de la foto. Se elige según la ocasión.",
        icon: "sparkles",
      },
      {
        title: "Personalización",
        text: "Mensaje, lazo o tarjeta. Nos dices qué quieres y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      {
        title: "Felpa hipoalergénica",
        text: "Felpa suave, hipoalergénica y que no se destiñe con el uso.",
      },
      {
        title: "Relleno antialérgico",
        text: "Relleno antialérgico blando, el mismo de toda la línea de peluches.",
      },
      {
        title: "Ojos y hocico",
        text: "Ojos grandes con pestañas y hocico en tela suave, como se ve en la foto.",
      },
      {
        title: "Pelo y ropa",
        text: "Pelo rubio con mechones, camisa morada de lunares, pantalón amarillo y zapatos morados con amarillo.",
      },
      {
        title: "Lavable",
        text: "Se puede lavar a máquina; las telas son hipoalergénicas y no se destiñen.",
      },
    ],
    workshop: { src: "/images/peluches/landing/bubu-mono-taller.webp", alt: "Taller de confección con peluches Bubu Mono" },
    lifestyle: [
      {
        src: "/images/peluches/landing/bubu-mono-ella.webp",
        alt: "Mujer joven con el Peluche Bubu Mono en el regazo",
        caption: "Para ella",
      },
      {
        src: "/images/peluches/landing/bubu-mono-pareja.webp",
        alt: "Pareja joven en el sofá con el Peluche Bubu Mono",
        caption: "En pareja",
      },
      {
        src: "/images/peluches/landing/bubu-mono-ninos.webp",
        alt: "Niña abrazando el Peluche Bubu Mono en su cuarto",
        caption: "Para los niños",
      },
    ],
    lifestyleNote:
      "Fotos de catálogo de la línea Bubu Mono. El peluche es el mismo que ves en las fotos del producto; el tamaño de referencia es el de 40 a 60 cm.",
    forWhom: [
      {
        title: "Cumpleaños",
        text: "Para el que ya tiene de todo y quiere algo distinto.",
        href: "/cumpleanos",
      },
      {
        title: "Aniversario",
        text: "Con globo y mensaje, para acompañar la sorpresa.",
        href: "/aniversario",
      },
      {
        title: "Baby shower",
        text: "Suave y lavable, para la cuna o la sala.",
        href: "/baby-shower",
      },
    ],
    care: [
      "Se puede lavar a máquina. Te recomendamos ciclo suave y meterlo en una funda.",
      "Sécalo a la sombra para que el morado y el amarillo se mantengan.",
      "No lo metas a la secadora caliente ni lo planches.",
    ],
    faq: [
      {
        q: "¿Es un peluche original o de marca licenciada?",
        a: "Es original de la fábrica: un personaje que diseñamos y fabricamos nosotros. No es licenciado y no se vende en otras tiendas.",
      },
      {
        q: "¿Cuánto cuesta el Peluche Bubu Mono?",
        a: "40 cm 45.000 pesos (12 USD), 60 cm 65.000 pesos (18 USD) y 1 metro 115.000 pesos (28 USD). En Colombia el precio se muestra en pesos y fuera de Colombia en dólares.",
      },
      {
        q: "¿Qué tamaño elijo, 40 cm o 60 cm?",
        a: "El de 40 cm es el que un niño de 4 a 8 años puede cargar. El de 60 cm es para dejarlo sentado en la cama. El de 1 metro ocupa una silla completa.",
      },
      {
        q: "¿De qué está hecho el Bubu?",
        a: "Felpa hipoalergénica con relleno antialérgico, hocico en tela suave y pelo de felpa. Se puede lavar a máquina.",
      },
      {
        q: "¿Hacen envíos a Colombia y Venezuela?",
        a: "Sí. En Colombia por Interrapidísimo y Servientrega; en Venezuela por MRW, Zoom y Tealca. El envío se cotiza según la ciudad.",
      },
      {
        q: "¿Puedo pedirlo al por mayor?",
        a: "Sí, hay precios al por mayor para pedidos desde 100 unidades. Escríbenos por WhatsApp y te pasamos la cotización.",
      },
      {
        q: "¿Se puede personalizar?",
        a: "Podemos agregar mensaje, lazo o tarjeta. Cuéntanos qué necesitas y te confirmamos qué se puede hacer con el tamaño que elijas.",
      },
    ],
    seo: {
      title: "Peluche Bubu Mono: tamaños, precios y fotos",
      description:
        "Peluche Bubu Mono de diseño propio: 40 cm y 60 cm, con globo y presentación de regalo. Fotos reales, materiales y precios. Envíos a Colombia y Venezuela.",
    },
    keywords: [
      "peluche bubu mono",
      "peluche personaje",
      "peluche original",
      "peluche 60 cm",
      "peluche con globo",
      "peluche al por mayor",
    ],
  },
]

export function getPlushLanding(slug: string): PlushLanding | undefined {
  return plushLandings.find((p) => p.slug === slug)
}

export function getOtherPlushLandings(slug: string): PlushLanding[] {
  return plushLandings.filter((p) => p.slug !== slug)
}

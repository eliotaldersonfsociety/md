import type { PlushLanding } from "@/lib/plush-landings"

// Landings de las otras dos líneas: cojines y cervicales.
// Precios y tallas tomados de la ficha de cada producto en la tienda (12 dic 2026).
// Las fotos de catálogo todavía no están en el repo: la página filtra las que no existan.

export interface Occasion {
  title: string
  text: string
  src?: string
  alt?: string
}

export interface LineLanding extends PlushLanding {
  category: "cojines" | "cervicales"
  noun: string
  occasions: Occasion[]
}

const SHIPPING_FAQ = {
  q: "¿Hacen envíos a Colombia y Venezuela?",
  a: "Sí. En Colombia por Interrapidísimo y Servientrega; en Venezuela por MRW, Zoom y Tealca. El envío se cotiza según la ciudad.",
}

const WHOLESALE_FAQ = {
  q: "¿Hay precio al por mayor?",
  a: "Sí, hay precios al por mayor para pedidos desde 100 unidades. Escríbenos por WhatsApp y te pasamos la cotización.",
}

const ORIGINAL_FAQ = {
  q: "¿Es original o de marca licenciada?",
  a: "Es original de la fábrica: un diseño que hacemos nosotros. No es licenciado y no se vende en otras tiendas.",
}

const CARE = [
  "Se puede lavar a máquina. Te recomendamos ciclo suave y meterlo en una funda.",
  "Sécalo a la sombra, no al sol directo, para que el color se mantenga.",
  "No lo metas a la secadora caliente ni lo planches.",
]

export const lineLandings: LineLanding[] = [
  {
    slug: "corazon-te-amo",
    category: "cojines",
    noun: "cojín",
    productSlug: "cojin-corazon-te-amo",
    name: "Cojín Corazón Te Amo",
    shortName: "Corazón Te Amo",
    badge: "El más regalado",
    tagline: "Corazón de tela con dos gaticos tomados de la mano y la frase TE AMO.",
    exclusive: {
      headline: "Un cojín que solo se hace aquí",
      text: "El dibujo de este corazón es nuestro: dos gaticos de nuestra propia línea, impresos en la tela. No es un diseño licenciado ni lo vende nadie más.",
      points: [
        {
          title: "Diseño propio",
          text: "Los personajes y la frase son de la fábrica. No es un cojín de marca licenciada.",
        },
        {
          title: "Impresión a todo color",
          text: "El dibujo va impreso en la tela, no es un parche pegado encima.",
        },
        {
          title: "No está en otras tiendas",
          text: "Nadie más lo vende. Se pide directo a la fábrica.",
        },
      ],
    },
    heroImage: "/images/cojines/6.webp",
    heroImageAlt: "Cojín Corazón Te Amo con dos gaticos y la frase TE AMO",
    intro: [
      "Este corazón es un diseño nuestro. No es un cojín licenciado ni una copia: los gaticos y la frase salen de la fábrica, y no lo vas a encontrar en otras tiendas.",
      "Es un cojín en forma de corazón, con el dibujo impreso a todo color sobre tela suave: un gato lila y una gata verde tomados de la mano, con la frase TE AMO en la parte de arriba y 'todo de ti me encanta' a un lado.",
      "Va en tamaño grande de 35 cm, que es el que se abraza y el que cabe en una cama o en un sofá. Es de los que más se piden para San Valentín y para aniversarios.",
    ],
    sizes: [{ label: "Grande - 35 cm", price: 22000 }],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "Es un solo tamaño, el grande de 35 cm: el que se abraza y el que se ve bien encima de la cama.",
    includes: [
      {
        title: "El cojín",
        text: "El corazón de 35 cm con el dibujo impreso, tal como se ve en la foto.",
        icon: "gift",
      },
      {
        title: "Impresión a color",
        text: "Los gaticos y la frase van impresos en la tela, a todo color.",
        icon: "sparkles",
      },
      {
        title: "Relleno incluido",
        text: "Llega relleno y armado, listo para poner en la cama o en el sofá.",
        icon: "package",
      },
      {
        title: "Personalización",
        text: "Si quieres agregar mensaje, lazo o tarjeta, nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      {
        title: "Tela hipoalergénica",
        text: "Tela suave al tacto, hipoalergénica y de la que no se destiñe con el uso.",
      },
      {
        title: "Impresión que aguanta",
        text: "El dibujo va impreso en la tela y no se descolora con el lavado.",
      },
      {
        title: "Relleno blando",
        text: "Llega relleno, con cuerpo suficiente para sostenerse solo en la cama.",
      },
      {
        title: "Forma de corazón",
        text: "El corte es en forma de corazón, con las costuras por dentro.",
      },
      {
        title: "Lavable",
        text: "Se puede lavar a máquina; las telas son hipoalergénicas.",
      },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "San Valentín",
        text: "Con flores o sin flores, es el regalo que se abre y se ve grande.",
        src: "/images/landing/corazon-te-amo-san-valentin.webp",
        alt: "Cojín Corazón Te Amo en una mesa con rosas rojas",
      },
      {
        title: "Aniversario",
        text: "Para el que ya tiene de todo y quiere algo con la cara de los dos.",
      },
      {
        title: "Cumpleaños de pareja",
        text: "Se entrega con mensaje o tarjeta, y queda en la cama el resto del año.",
      },
    ],
    forWhom: [
      { title: "San Valentín", text: "El regalo clásico, con nuestro dibujo.", href: "/san-valentin" },
      { title: "Aniversario", text: "Con globo y mensaje si lo quieres completo.", href: "/aniversario" },
      { title: "Amor y amistad", text: "Para el amigo secreto y el Día del Amor.", href: "/amor-y-amistad" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cojín Corazón Te Amo?",
        a: "El tamaño grande de 35 cm cuesta $22.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      {
        q: "¿De qué tamaño es?",
        a: "Es de 35 cm, el tamaño grande. Es el que se abraza y el que se ve bien encima de la cama o en un sofá.",
      },
      {
        q: "¿Llega relleno?",
        a: "Sí, llega relleno y armado, listo para ponerlo donde quieras.",
      },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cojín Corazón Te Amo de 35 cm",
      description:
        "Cojín corazón con dos gaticos y la frase TE AMO, de 35 cm, impreso a todo color. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cojin corazon te amo", "cojin para san valentin", "cojin de pareja", "cojin 35 cm", "cojin al por mayor"],
  },
  {
    slug: "corazon-feliz-dia-mama",
    category: "cojines",
    noun: "cojín",
    productSlug: "cojin-corazon-feliz-dia-mama",
    name: "Cojín Corazón Feliz Día Mamá",
    shortName: "Corazón Feliz Día Mamá",
    tagline: "Corazón de tela con el mensaje Feliz Día Mamá, listo para regalar.",
    exclusive: {
      headline: "Un cojín que solo se hace aquí",
      text: "El corazón y su dibujo son nuestros. No es un cojín licenciado: lo diseñamos y lo imprimimos en la fábrica, y no lo vende nadie más.",
      points: [
        {
          title: "Diseño propio",
          text: "El dibujo y el mensaje son de la fábrica. No es una marca licenciada.",
        },
        {
          title: "Impresión a todo color",
          text: "Va impreso en la tela, no es un parche pegado encima.",
        },
        {
          title: "No está en otras tiendas",
          text: "Nadie más lo vende. Se pide directo a la fábrica.",
        },
      ],
    },
    heroImage: "/images/cojines/3.webp",
    heroImageAlt: "Cojín Corazón Feliz Día Mamá",
    intro: [
      "Este corazón lo diseñamos nosotros, y por eso no lo vas a encontrar en otra tienda: no es un cojín licenciado, es de la fábrica.",
      "Es un cojín en forma de corazón con el mensaje Feliz Día Mamá impreso a todo color sobre tela suave. Va en tamaño grande de 35 cm.",
      "Es de los que más se piden para el Día de la Madre, para el cumpleaños de mamá y para acompañar un desayuno sorpresa.",
    ],
    sizes: [{ label: "Grande - 35 cm", price: 22000 }],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "Es un solo tamaño, el grande de 35 cm: el que se abraza y el que se ve bien en la cama.",
    includes: [
      { title: "El cojín", text: "El corazón de 35 cm con el mensaje, tal como se ve en la foto.", icon: "gift" },
      { title: "Impresión a color", text: "El mensaje va impreso en la tela, a todo color.", icon: "sparkles" },
      { title: "Relleno incluido", text: "Llega relleno y armado, listo para regalar.", icon: "package" },
      {
        title: "Personalización",
        text: "Podemos agregar mensaje, lazo o tarjeta. Nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      { title: "Tela hipoalergénica", text: "Tela suave, hipoalergénica y que no se destiñe con el uso." },
      { title: "Impresión que aguanta", text: "El mensaje va impreso en la tela y no se descolora con el lavado." },
      { title: "Relleno blando", text: "Llega relleno, con cuerpo suficiente para sostenerse solo." },
      { title: "Forma de corazón", text: "El corte es en forma de corazón, con las costuras por dentro." },
      { title: "Lavable", text: "Se puede lavar a máquina; las telas son hipoalergénicas." },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "Día de la Madre",
        text: "El regalo que se entrega con el desayuno y se queda en la cama.",
        src: "/images/landing/corazon-feliz-dia-mama-madre.webp",
        alt: "Cojín Corazón Feliz Día Mamá en una bandeja de desayuno",
      },
      { title: "Cumpleaños de mamá", text: "Con mensaje o tarjeta, para acompañar la torta." },
      { title: "Navidad", text: "Para el amigo secreto de la casa y para la abuela." },
    ],
    forWhom: [
      { title: "Día de la Madre", text: "El clásico que nunca falla.", href: "/dia-de-la-madre" },
      { title: "Cumpleaños", text: "Para acompañar la torta y las flores.", href: "/cumpleanos" },
      { title: "Navidad", text: "Para el amigo secreto y los detalles de la casa.", href: "/navidad" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cojín Corazón Feliz Día Mamá?",
        a: "El tamaño grande de 35 cm cuesta $22.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      { q: "¿De qué tamaño es?", a: "Es de 35 cm, el tamaño grande: el que se abraza y se ve bien en la cama." },
      { q: "¿Llega relleno?", a: "Sí, llega relleno y armado, listo para regalar." },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cojín Corazón Feliz Día Mamá de 35 cm",
      description:
        "Cojín corazón con el mensaje Feliz Día Mamá, de 35 cm, impreso a todo color. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cojin dia de la madre", "cojin feliz dia mama", "regalo para mama", "cojin 35 cm", "cojin al por mayor"],
  },
  {
    slug: "corazon-feliz-cumpleanos",
    category: "cojines",
    noun: "cojín",
    productSlug: "cojin-corazon-feliz-cumpleanos",
    name: "Cojín Corazón Feliz Cumpleaños",
    shortName: "Corazón Feliz Cumpleaños",
    tagline: "Corazón de tela con el mensaje Feliz Cumpleaños, para entregar el día.",
    exclusive: {
      headline: "Un cojín que solo se hace aquí",
      text: "El corazón y su dibujo son de la fábrica. No es un cojín licenciado: lo diseñamos e imprimimos nosotros, y no lo vende nadie más.",
      points: [
        { title: "Diseño propio", text: "El dibujo y el mensaje son nuestros. No es una marca licenciada." },
        { title: "Impresión a todo color", text: "Va impreso en la tela, no es un parche pegado encima." },
        { title: "No está en otras tiendas", text: "Nadie más lo vende. Se pide directo a la fábrica." },
      ],
    },
    heroImage: "/images/cojines/11.webp",
    heroImageAlt: "Cojín Corazón Feliz Cumpleaños",
    intro: [
      "Este corazón es un diseño propio de la fábrica. No es licenciado ni se vende en otras tiendas.",
      "Es un cojín en forma de corazón con el mensaje Feliz Cumpleaños impreso a todo color sobre tela suave, en tamaño grande de 35 cm.",
      "Sirve para el cumpleaños de cualquier edad: se entrega con la torta o con el regalo grande, y queda en la cama o en el sofá después de la fiesta.",
    ],
    sizes: [{ label: "Grande - 35 cm", price: 22000 }],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "Es un solo tamaño, el grande de 35 cm: el que se abraza y el que se ve bien en la cama.",
    includes: [
      { title: "El cojín", text: "El corazón de 35 cm con el mensaje, tal como se ve en la foto.", icon: "gift" },
      { title: "Impresión a color", text: "El mensaje va impreso en la tela, a todo color.", icon: "sparkles" },
      { title: "Relleno incluido", text: "Llega relleno y armado, listo para regalar.", icon: "package" },
      {
        title: "Personalización",
        text: "Podemos agregar mensaje, lazo o tarjeta. Nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      { title: "Tela hipoalergénica", text: "Tela suave, hipoalergénica y que no se destiñe con el uso." },
      { title: "Impresión que aguanta", text: "El mensaje va impreso en la tela y no se descolora con el lavado." },
      { title: "Relleno blando", text: "Llega relleno, con cuerpo suficiente para sostenerse solo." },
      { title: "Forma de corazón", text: "El corte es en forma de corazón, con las costuras por dentro." },
      { title: "Lavable", text: "Se puede lavar a máquina; las telas son hipoalergénicas." },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "Cumpleaños",
        text: "Se entrega con la torta, antes de abrir el regalo grande.",
        src: "/images/landing/corazon-feliz-cumpleanos-cumple.webp",
        alt: "Cojín Corazón Feliz Cumpleaños junto a una torta con velas",
      },
      { title: "Navidad", text: "Para el amigo secreto y para los sobrinos." },
      { title: "Sorpresa sin motivo", text: "Para el que no espera nada y se lleva el corazón." },
    ],
    forWhom: [
      { title: "Cumpleaños", text: "El detalle que se ve apenas se abre la bolsa.", href: "/cumpleanos" },
      { title: "Navidad", text: "Para el amigo secreto de la oficina.", href: "/navidad" },
      { title: "Día del Niño", text: "Para los más chicos de la casa.", href: "/dia-del-nino" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cojín Corazón Feliz Cumpleaños?",
        a: "El tamaño grande de 35 cm cuesta $22.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      { q: "¿De qué tamaño es?", a: "Es de 35 cm, el tamaño grande: el que se abraza y se ve bien en la cama." },
      { q: "¿Llega relleno?", a: "Sí, llega relleno y armado, listo para regalar." },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cojín Corazón Feliz Cumpleaños de 35 cm",
      description:
        "Cojín corazón con el mensaje Feliz Cumpleaños, de 35 cm, impreso a todo color. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cojin feliz cumpleanos", "cojin de cumpleanos", "regalo de cumpleanos", "cojin 35 cm", "cojin al por mayor"],
  },
  {
    slug: "cervical-tqm",
    category: "cervicales",
    noun: "cervical",
    productSlug: "cervical-tqm",
    name: "Cervical TQM",
    shortName: "Cervical TQM",
    badge: "Con antifaz",
    tagline: "Almohada de cuello en forma de U, con antifaz a juego y la frase TQM.",
    exclusive: {
      headline: "Un cervical que solo se hace aquí",
      text: "El diseño de este cervical es nuestro: los conejitos, el TQM y el antifaz a juego salen de la fábrica. No es licenciado y no lo vende nadie más.",
      points: [
        { title: "Diseño propio", text: "Los personajes y la frase son de la fábrica. No es una marca licenciada." },
        { title: "Con antifaz a juego", text: "Incluye el antifaz con los ojos abiertos, del mismo diseño." },
        { title: "No está en otras tiendas", text: "Nadie más lo vende. Se pide directo a la fábrica." },
      ],
    },
    heroImage: "/images/cervicales/8.webp",
    heroImageAlt: "Cervical TQM en forma de U con antifaz a juego",
    intro: [
      "Este cervical es un diseño de la fábrica. No es licenciado ni se vende en otras tiendas: los conejitos y el TQM son nuestros.",
      "Es una almohada de cuello en forma de U, con la frase TQM impresa a todo color, y viene con el antifaz a juego que tiene los ojos dibujados.",
      "Sirve para el bus, para el avión y para la siesta en la casa. Es de los que más se piden para Navidad y para el amigo secreto, porque es barato y se ve gracioso.",
    ],
    sizes: [{ label: "Con antifaz", price: 25000 }],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "La presentación con antifaz es la completa: el cervical más la máscara de dormir del mismo diseño.",
    includes: [
      { title: "El cervical", text: "La almohada de cuello en forma de U con el diseño TQM.", icon: "gift" },
      { title: "El antifaz", text: "La máscara de dormir a juego, con los ojos abiertos dibujados.", icon: "sparkles" },
      { title: "Impresión a color", text: "Los conejitos y la frase van impresos en la tela.", icon: "package" },
      {
        title: "Personalización",
        text: "Si quieres mensaje, lazo o tarjeta, nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      { title: "Tela hipoalergénica", text: "Tela suave al cuello, hipoalergénica y que no se destiñe." },
      { title: "Relleno blando", text: "Relleno suave que se adapta al cuello sin apretar." },
      { title: "Impresión a color", text: "El diseño va impreso en la tela, no es un parche pegado." },
      { title: "Antifaz a juego", text: "El antifaz viene en la misma tela y con el mismo dibujo." },
      { title: "Lavable", text: "Se puede lavar a máquina; las telas son hipoalergénicas." },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "Navidad y amigo secreto",
        text: "El regalo que se ve gracioso cuando se abre, y se usa de verdad.",
        src: "/images/landing/cervical-tqm-navidad.webp",
        alt: "Cervical TQM como regalo de Navidad junto a un árbol iluminado",
      },
      { title: "Viajes largos", text: "Para el bus, el avión y la siesta en la casa." },
      { title: "Cumpleaños", text: "Para el que viaja seguido y nunca lleva almohada." },
    ],
    forWhom: [
      { title: "Navidad", text: "Para el amigo secreto y los detalles de la oficina.", href: "/navidad" },
      { title: "Cumpleaños", text: "Barato, útil y con diseño propio.", href: "/cumpleanos" },
      { title: "Empresas", text: "Para detalles corporativos y eventos.", href: "/empresas" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cervical TQM?",
        a: "La presentación con antifaz cuesta $25.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      { q: "¿Qué incluye?", a: "El cervical en forma de U y el antifaz a juego, con el mismo diseño." },
      { q: "¿Para qué sirve?", a: "Para sostener el cuello en viajes largos, en el bus o el avión, y para la siesta en la casa." },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cervical TQM con antifaz a juego",
      description:
        "Cervical en forma de U con la frase TQM y antifaz a juego, impreso a todo color. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cervical tqm", "almohada de cuello", "cervical con antifaz", "regalo amigo secreto", "cervical al por mayor"],
  },
  {
    slug: "cervical-te-amo",
    category: "cervicales",
    noun: "cervical",
    productSlug: "cervical-te-amo",
    name: "Cervical Te Amo",
    shortName: "Cervical Te Amo",
    tagline: "Almohada de cuello con la frase Te Amo, con o sin antifaz.",
    exclusive: {
      headline: "Un cervical que solo se hace aquí",
      text: "El diseño es de la fábrica: el dibujo y la frase Te Amo son nuestros, y no se venden en otras tiendas.",
      points: [
        { title: "Diseño propio", text: "El dibujo y la frase son de la fábrica. No es una marca licenciada." },
        { title: "Con o sin antifaz", text: "Se pide solo el cervical o con el antifaz a juego." },
        { title: "No está en otras tiendas", text: "Nadie más lo vende. Se pide directo a la fábrica." },
      ],
    },
    heroImage: "/images/cervicales/17.webp",
    heroImageAlt: "Cervical Te Amo en forma de U",
    intro: [
      "Este cervical es un diseño nuestro. No es licenciado ni se vende en otras tiendas: el dibujo y la frase salen de la fábrica.",
      "Es una almohada de cuello en forma de U con la frase Te Amo impresa a todo color. Se puede pedir sola o con el antifaz a juego.",
      "Es el regalo de pareja que no es un peluche: se usa en el bus, en el avión y en la siesta del domingo.",
    ],
    sizes: [
      { label: "Sin antifaz", price: 20000 },
      { label: "Con antifaz", price: 25000 },
    ],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "El antifaz es la máscara de dormir a juego. Si es para regalo de pareja, la presentación con antifaz se ve más completa.",
    includes: [
      { title: "El cervical", text: "La almohada de cuello en forma de U con el diseño Te Amo.", icon: "gift" },
      { title: "Antifaz opcional", text: "Si eliges la presentación con antifaz, llega la máscara a juego.", icon: "sparkles" },
      { title: "Impresión a color", text: "El dibujo y la frase van impresos en la tela.", icon: "package" },
      {
        title: "Personalización",
        text: "Podemos agregar mensaje, lazo o tarjeta. Nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      { title: "Tela hipoalergénica", text: "Tela suave al cuello, hipoalergénica y que no se destiñe." },
      { title: "Relleno blando", text: "Relleno suave que se adapta al cuello sin apretar." },
      { title: "Impresión a color", text: "El diseño va impreso en la tela, no es un parche pegado." },
      { title: "Antifaz a juego", text: "El antifaz, cuando lo pides, viene en la misma tela y con el mismo dibujo." },
      { title: "Lavable", text: "Se puede lavar a máquina; las telas son hipoalergénicas." },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "San Valentín",
        text: "Para el regalo de pareja que no es otro peluche.",
        src: "/images/landing/cervical-te-amo-san-valentin.webp",
        alt: "Cervical Te Amo en una mesa con rosas y una tarjeta",
      },
      { title: "Aniversario", text: "Con antifaz, para el viaje que van a hacer juntos." },
      { title: "Cumpleaños", text: "Para el que viaja seguido y duerme en el bus." },
    ],
    forWhom: [
      { title: "San Valentín", text: "El detalle de pareja que sí se usa.", href: "/san-valentin" },
      { title: "Aniversario", text: "Con antifaz y mensaje.", href: "/aniversario" },
      { title: "Amor y amistad", text: "Para el amigo secreto de la oficina.", href: "/amor-y-amistad" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cervical Te Amo?",
        a: "Sin antifaz cuesta $20.000 y con antifaz $25.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      { q: "¿Qué diferencia hay entre las dos presentaciones?", a: "La de con antifaz incluye la máscara de dormir a juego. La de sin antifaz es solo el cervical." },
      { q: "¿Para qué sirve?", a: "Para sostener el cuello en viajes largos y para la siesta en la casa." },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cervical Te Amo, con o sin antifaz",
      description:
        "Cervical en forma de U con la frase Te Amo, con o sin antifaz a juego. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cervical te amo", "almohada de cuello pareja", "cervical con antifaz", "regalo san valentin", "cervical al por mayor"],
  },
  {
    slug: "cervical-feliz-dia-mama",
    category: "cervicales",
    noun: "cervical",
    productSlug: "cervical-feliz-dia-mama",
    name: "Cervical Feliz Día Mamá",
    shortName: "Cervical Feliz Día Mamá",
    badge: "Con antifaz",
    tagline: "Almohada de cuello con el mensaje Feliz Día Mamá y antifaz a juego.",
    exclusive: {
      headline: "Un cervical que solo se hace aquí",
      text: "El diseño es de la fábrica: el dibujo, el mensaje y el antifaz a juego son nuestros. No es licenciado y no se vende en otras tiendas.",
      points: [
        { title: "Diseño propio", text: "El dibujo y el mensaje son de la fábrica. No es una marca licenciada." },
        { title: "Con antifaz a juego", text: "Incluye la máscara de dormir del mismo diseño." },
        { title: "No está en otras tiendas", text: "Nadie más lo vende. Se pide directo a la fábrica." },
      ],
    },
    heroImage: "/images/cervicales/7.webp",
    heroImageAlt: "Cervical Feliz Día Mamá con antifaz a juego",
    intro: [
      "Este cervical lo diseñamos nosotros. No es un producto licenciado y no lo vas a encontrar en otras tiendas.",
      "Es una almohada de cuello en forma de U con el mensaje Feliz Día Mamá impreso a todo color, y viene con el antifaz a juego.",
      "Es el regalo del Día de la Madre para la mamá que viaja o que se echa la siesta: barato, útil y con diseño propio.",
    ],
    sizes: [{ label: "Con antifaz", price: 25000 }],
    sizeNote: "En Colombia el precio se muestra en pesos; si entras desde Venezuela verás el valor en dólares.",
    sizeHelp: "La presentación con antifaz es la completa: el cervical más la máscara de dormir del mismo diseño.",
    includes: [
      { title: "El cervical", text: "La almohada de cuello en forma de U con el mensaje.", icon: "gift" },
      { title: "El antifaz", text: "La máscara de dormir a juego, del mismo diseño.", icon: "sparkles" },
      { title: "Impresión a color", text: "El dibujo y el mensaje van impresos en la tela.", icon: "package" },
      {
        title: "Personalización",
        text: "Si quieres mensaje, lazo o tarjeta, nos dices qué necesitas y te confirmamos por WhatsApp.",
        icon: "heart",
      },
    ],
    materials: [
      { title: "Tela hipoalergénica", text: "Tela suave al cuello, hipoalergénica y que no se destiñe." },
      { title: "Relleno blando", text: "Relleno suave que se adapta al cuello sin apretar." },
      { title: "Impresión a color", text: "El diseño va impreso en la tela, no es un parche pegado." },
      { title: "Antifaz a juego", text: "El antifaz viene en la misma tela y con el mismo dibujo." },
      { title: "Lavable", text: "Se puede lavar a máquina; las telas son hipoalergénicas." },
    ],
    lifestyle: [],
    occasions: [
      {
        title: "Día de la Madre",
        text: "Con el desayuno en la cama, para la mamá que se echa la siesta.",
        src: "/images/landing/cervical-feliz-dia-mama-madre.webp",
        alt: "Cervical Feliz Día Mamá con antifaz en una bandeja de desayuno",
      },
      { title: "Cumpleaños de mamá", text: "Con mensaje o tarjeta, para acompañar las flores." },
      { title: "Navidad", text: "Para el amigo secreto de la casa." },
    ],
    forWhom: [
      { title: "Día de la Madre", text: "Útil y con mensaje, sin gastar de más.", href: "/dia-de-la-madre" },
      { title: "Cumpleaños", text: "Para acompañar las flores y la torta.", href: "/cumpleanos" },
      { title: "Navidad", text: "Para el amigo secreto y los detalles de la oficina.", href: "/navidad" },
    ],
    care: CARE,
    faq: [
      {
        q: "¿Cuánto cuesta el Cervical Feliz Día Mamá?",
        a: "La presentación con antifaz cuesta $25.000 pesos colombianos. Si estás en Venezuela te lo cotizamos en dólares por WhatsApp.",
      },
      { q: "¿Qué incluye?", a: "El cervical en forma de U y el antifaz a juego, con el mismo diseño." },
      { q: "¿Para qué sirve?", a: "Para sostener el cuello en viajes largos y para la siesta en la casa." },
      ORIGINAL_FAQ,
      SHIPPING_FAQ,
      WHOLESALE_FAQ,
    ],
    seo: {
      title: "Cervical Feliz Día Mamá con antifaz",
      description:
        "Cervical en forma de U con el mensaje Feliz Día Mamá y antifaz a juego. Diseño propio de la fábrica. Envíos a Colombia y Venezuela.",
    },
    keywords: ["cervical dia de la madre", "regalo para mama", "cervical con antifaz", "almohada de cuello", "cervical al por mayor"],
  },
]

// Bloque de ocasión para las tres landings de peluche que ya están publicadas.
export const plushOccasions: Record<string, Occasion[]> = {
  "mimi-gata": [
    {
      title: "Cumpleaños",
      text: "Con globo y mensaje, para el día que se abre la bolsa.",
      src: "/images/landing/mimi-gata-cumpleanos.webp",
      alt: "Peluche Mimi Gata con globo en una fiesta de cumpleaños",
    },
    { title: "San Valentín", text: "El de 60 cm es el que se abraza en la cama." },
    { title: "Navidad", text: "Para el regalo grande del árbol." },
  ],
  "milo-gato": [
    {
      title: "Cumpleaños",
      text: "Con globo y lazo, listo para entregar.",
      src: "/images/landing/milo-gato-cumpleanos.webp",
      alt: "Peluche Milo Gato con globo en una fiesta de cumpleaños",
    },
    { title: "Navidad", text: "Para el regalo grande del árbol." },
    { title: "Día del Niño", text: "Color y ropa que llaman la atención de los chicos." },
  ],
  "bubu-mono": [
    {
      title: "Cumpleaños",
      text: "Para el que ya tiene de todo y quiere algo distinto.",
      src: "/images/landing/bubu-mono-cumpleanos.webp",
      alt: "Peluche Bubu Mono con globo en una fiesta de cumpleaños",
    },
    { title: "San Valentín", text: "Con globo y mensaje, para la pareja." },
    { title: "Navidad", text: "Para el regalo grande del árbol." },
  ],
}

export function getLineLanding(category: "cojines" | "cervicales", slug: string) {
  return lineLandings.find((item) => item.category === category && item.slug === slug)
}

export function getLineLandings(category: "cojines" | "cervicales") {
  return lineLandings.filter((item) => item.category === category)
}

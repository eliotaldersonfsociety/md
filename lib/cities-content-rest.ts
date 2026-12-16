// Contenido propio de las ciudades restantes, por tandas.
// Va aparte de lib/cities-content.ts porque el editor web de GitHub no maneja
// bien archivos de más de ~60 KB, y así cada tanda se edita sola.
import type { CityContent } from "./cities-content"

export const restCityContent: Record<string, CityContent> = {
  barranquilla: {
    title: "Peluches y regalos con entrega en Barranquilla",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Barranquilla por Interrapidísimo y Servientrega. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Barranquilla",
    lead: "De la fábrica en Cúcuta a Barranquilla en 3 a 5 días hábiles, con guía de la transportadora y el envío se cotiza según la ciudad.",
    intro: [
      "Barranquilla compra regalo para evento: cumpleaños, baby shower, grados y el detalle de fin de año de las empresas del norte de la ciudad. También es una plaza donde el peluche grande se pide para decorar locales y vitrinas en temporada.",
      "Producimos en Cúcuta y despachamos a toda el área metropolitana. El clima pesa en la elección: por eso aquí se piden mucho los cojines y cervicales con tela lavable, además del peluche clásico.",
    ],
    zones: {
      title: "Zonas de Barranquilla y el área metropolitana",
      items: ["El Prado y Alto Prado", "Buenavista y Villa Santos", "Centro", "Riomar", "Soledad", "Puerto Colombia"],
      note: "También despachamos a Malambo, Galapa y Baranoa por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Barranquilla",
      points: [
        "Interrapidísimo o Servientrega, con guía desde el despacho.",
        "3 a 5 días hábiles después de confirmar el pedido.",
        "El envío se cotiza según la ciudad y el peso.",
        "Pedidos de empresa: caja rotulada y lista de contenido.",
      ],
      note: "Para diciembre y temporada de eventos, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Regalos para empresas", text: "Peluches con logo y detalles para clientes y equipo.", href: "/empresas", cta: "Ver corporativo" },
      { title: "Cojines y cervicales", text: "Tela lavable e hipoalergénica, pensada para el calor.", href: "/cojines", cta: "Ver cojines" },
      { title: "Peluche gigante", text: "El de 1 metro para cumpleaños y vitrinas.", href: "/peluches-gigantes", cta: "Ver gigantes" },
    ],
    faqs: [
      { q: "¿Hacen envíos a Barranquilla?", a: "Sí, a toda el área metropolitana por Interrapidísimo o Servientrega, con guía para seguir el pedido." },
      { q: "¿Cuánto tarda el envío a Barranquilla?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Los peluches aguantan el clima de la costa?", a: "Sí. Las telas son hipoalergénicas, se lavan y no se destiñen con la humedad." },
      { q: "¿Puedo pedir factura para mi empresa?", a: "Sí, con los datos fiscales que nos envíes y cotización previa si es por volumen." },
    ],
    nearby: ["cartagena", "santa-marta", "bogota"],
  },

  bucaramanga: {
    title: "Peluches y regalos con entrega en Bucaramanga",
    description:
      "Peluches gigantes, cojines y regalos personalizados para Bucaramanga y su área metropolitana. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Bucaramanga",
    lead: "Bucaramanga, Floridablanca, Girón y Piedecuesta: entrega en 3 a 5 días hábiles con Interrapidísimo o Servientrega.",
    intro: [
      "Bucaramanga es la plaza más cercana a nuestra fábrica después de Cúcuta, y se nota en los tiempos. Aquí los pedidos son sobre todo de regalo personalizado: peluches con nombre para cumpleaños y baby showers, y arreglos con peluche para enviar a domicilio en el área metropolitana.",
      "También atendemos empresas y universidades de la ciudad con detalles por volumen. Despachamos a los cuatro municipios del área metropolitana con la misma transportadora y te damos la guía el día del despacho.",
    ],
    zones: {
      title: "Zonas de Bucaramanga y el área metropolitana",
      items: ["Cabecera del Llano", "Cañaveral", "Sotomayor", "Centro", "Floridablanca", "Girón y Piedecuesta"],
      note: "Cubrimos todo el área metropolitana; también despachamos a San Gil y Barichara.",
    },
    delivery: {
      title: "Entrega en Bucaramanga",
      points: [
        "3 a 5 días hábiles, uno de los trayectos más cortos desde Cúcuta.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Retiro en fábrica disponible si vienes a Cúcuta.",
      ],
      note: "Si necesitas el pedido para una fecha exacta, dínosla al cotizar.",
    },
    angles: [
      { title: "Peluches con nombre", text: "Bordado o tarjeta con el nombre y la fecha.", href: "/peluches", cta: "Ver peluches" },
      { title: "Arreglos con peluche", text: "Armados para enviar a domicilio en el área metropolitana.", href: "/regalos-y-arreglos", cta: "Ver arreglos" },
      { title: "Baby shower", text: "Peluches suaves y lavables con el nombre del bebé.", href: "/baby-shower", cta: "Ver baby shower" },
    ],
    faqs: [
      { q: "¿Envían a Bucaramanga y su área metropolitana?", a: "Sí, a Bucaramanga, Floridablanca, Girón y Piedecuesta, con guía de la transportadora." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles. Es una de las rutas más cortas porque estamos en Cúcuta." },
      { q: "¿Puedo recoger en la fábrica?", a: "Sí. Coordinas por WhatsApp y retiras en Cúcuta sin costo de envío." },
      { q: "¿Hacen pedidos por volumen?", a: "Sí, con precio al por mayor y cotización previa." },
    ],
    nearby: ["cucuta", "bogota", "medellin"],
  },

  "santa-marta": {
    title: "Peluches y regalos con entrega en Santa Marta",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Santa Marta: hoteles, eventos y domicilios. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Santa Marta",
    lead: "Santa Marta recibe nuestros pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía y empaque reforzado.",
    intro: [
      "Santa Marta pide dos cosas: el regalo a domicilio para una fecha especial y el peluche por volumen para hoteles y locales del Rodadero y el Centro Histórico. Es una ciudad donde el turismo mueve la compra de temporada.",
      "Producimos en Cúcuta y despachamos a toda la ciudad y al corredor turístico. Si el pedido es para un hotel, va con rótulo del establecimiento; si es un regalo, sin factura dentro de la caja.",
    ],
    zones: {
      title: "Zonas de Santa Marta",
      items: ["El Rodadero", "Centro Histórico", "Bello Horizonte", "Pozos Colorados", "Mamatoco", "Taganga"],
      note: "También despachamos a Ciénaga y a la zona de parques nacionales por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Santa Marta",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos de hotel o local: caja rotulada y lista de contenido.",
      ],
      note: "En temporada alta (diciembre y Semana Santa) conviene pedir con dos semanas de margen.",
    },
    angles: [
      { title: "Hoteles y locales", text: "Peluches por volumen para recepción, vitrina y habitación.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Regalo a domicilio", text: "Peluches y cojines personalizados con mensaje.", href: "/peluches", cta: "Ver peluches" },
      { title: "Peluche gigante", text: "El de 1 metro para sorprender en la ciudad.", href: "/peluches-gigantes", cta: "Ver gigantes" },
    ],
    faqs: [
      { q: "¿Envían a Santa Marta?", a: "Sí, a toda la ciudad por Interrapidísimo o Servientrega, con guía para seguir el pedido." },
      { q: "¿Cuánto tarda el envío a Santa Marta?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en hoteles?", a: "Sí, con rótulo del establecimiento y confirmación de la guía para recepción." },
      { q: "¿Hay precio al por mayor?", a: "Sí, para hoteles, tiendas y revendedores, con cotización previa." },
    ],
    nearby: ["barranquilla", "cartagena", "valledupar"],
  },

  pereira: {
    title: "Peluches y regalos con entrega en Pereira",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Pereira y el eje cafetero. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Pereira",
    lead: "Pereira y el eje cafetero reciben pedidos en 3 a 5 días hábiles, con guía de Interrapidísimo o Servientrega.",
    intro: [
      "Pereira es una plaza de regalo personalizado y de empresa mediana: peluches con nombre para cumpleaños, cojines con foto y detalles para clientes del comercio del centro y de la Circunvalar. También nos escriben desde Dosquebradas y Santa Rosa.",
      "Producimos en Cúcuta y despachamos a todo el eje cafetero con la misma transportadora. Si el pedido es para varias personas, lo empacamos individualmente y te enviamos la lista para repartir.",
    ],
    zones: {
      title: "Zonas de Pereira y el eje cafetero",
      items: ["Circunvalar", "Álamos y Pinares", "Centro", "Dosquebradas", "Santa Rosa de Cabal", "Cartago"],
      note: "Cubrimos también Armenia y Manizales por la misma ruta.",
    },
    delivery: {
      title: "Entrega en Pereira",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque individual para pedidos de varias personas.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Cojines con foto", text: "El regalo más pedido en el eje cafetero.", href: "/cojines", cta: "Ver cojines" },
      { title: "Peluches personalizados", text: "Nombre, fecha o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
      { title: "Detalles de empresa", text: "Peluches con logo para clientes y equipo.", href: "/empresas", cta: "Cotizar" },
    ],
    faqs: [
      { q: "¿Envían a Pereira?", a: "Sí, a Pereira y a todo el eje cafetero por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hacen cojines con foto?", a: "Sí. Envíanos la foto en buena resolución y te mostramos la prueba antes de producir." },
      { q: "¿Hay mínimo de compra?", a: "Para regalos al detal no. Para pedidos de empresa se cotiza por volumen." },
    ],
    nearby: ["manizales", "armenia", "cali"],
  },
  barquisimeto: {
    title: "Peluches y regalos con entrega en Barquisimeto",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Barquisimeto y Lara por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Barquisimeto",
    lead: "Barquisimeto es plaza de comercio: al detal y al por mayor, con entrega por MRW, Zoom o Tealca en 5 a 10 días hábiles.",
    intro: [
      "Barquisimeto es una de las ciudades donde más se compra para revender. El comercio del centro y de la avenida Venezuela mueve pedidos al por mayor, y al mismo tiempo hay demanda de regalo personalizado para cumpleaños y baby showers.",
      "Producimos en Cúcuta y despachamos a Lara por MRW, Zoom o Tealca. Si vas a revender, te enviamos la lista al por mayor y te ayudamos a escoger los tamaños que más rotan en tu zona.",
    ],
    zones: {
      title: "Zonas de Barquisimeto y Lara",
      items: ["Centro", "Este y Cabudare", "Nueva Segovia", "El Paraíso", "Quíbor", "Carora"],
      note: "Despachamos a todo el estado Lara por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Barquisimeto",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Al por mayor para revender", text: "Precio por volumen para tiendas y revendedores de Lara.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Peluches personalizados", text: "Con nombre o mensaje, desde una unidad.", href: "/peluches", cta: "Ver peluches" },
      { title: "Cojines y cervicales", text: "Detalle útil para sala, oficina y carro.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Barquisimeto?", a: "Sí, a Barquisimeto y a todo Lara por MRW, Zoom o Tealca, con guía para seguir el pedido." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora y la ruta." },
      { q: "¿Hay precio al por mayor?", a: "Sí. Escríbenos por WhatsApp y te enviamos la lista por volumen." },
      { q: "¿Puedo combinar peluches y cojines en un pedido?", a: "Sí, sale todo en un mismo despacho con lista de contenido." },
    ],
    nearby: ["caracas", "valencia", "maracay"],
  },

  barcelona: {
    title: "Peluches y regalos con entrega en Barcelona y Puerto La Cruz",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Barcelona, Puerto La Cruz y Lechería por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos personalizados en Barcelona y Puerto La Cruz",
    lead: "El eje Anzoátegui (Barcelona, Puerto La Cruz, Lechería) recibe pedidos en 5 a 10 días hábiles por MRW, Zoom o Tealca.",
    intro: [
      "En el eje de Anzoátegui la compra se reparte entre el regalo familiar y el detalle para hoteles y locales de Lechería y Puerto La Cruz, que en temporada de playa piden por volumen.",
      "Producimos en Cúcuta y despachamos a Barcelona, Puerto La Cruz, Lechería y Guanta. Si el pedido es para un hotel o una tienda, va con rótulo y lista de contenido; si es un regalo, sin factura dentro de la caja.",
    ],
    zones: {
      title: "Zonas de Anzoátegui",
      items: ["Barcelona centro", "Puerto La Cruz", "Lechería", "Guanta", "El Tigre", "Anaco"],
      note: "Despachamos a todo el estado por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Anzoátegui",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos de hotel o tienda: caja rotulada y lista de contenido.",
      ],
      note: "En temporada de playa y diciembre, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Hoteles y tiendas", text: "Peluches por volumen para vitrina y habitación.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Peluche gigante", text: "El de 1 metro para regalar.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Cojines personalizados", text: "Con foto, nombre o frase.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Puerto La Cruz y Lechería?", a: "Sí, a todo el eje de Anzoátegui por MRW, Zoom o Tealca." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora." },
      { q: "¿Entregan en hoteles?", a: "Sí, con rótulo del establecimiento y confirmación de la guía." },
      { q: "¿Hay precio al por mayor?", a: "Sí, para tiendas y revendedores, con cotización previa." },
    ],
    nearby: ["caracas", "ciudad-guayana", "margarita"],
  },

  "ciudad-guayana": {
    title: "Peluches y regalos con entrega en Ciudad Guayana",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Puerto Ordaz, San Félix y Ciudad Guayana por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos personalizados en Ciudad Guayana",
    lead: "Puerto Ordaz y San Félix reciben pedidos en 5 a 10 días hábiles por MRW, Zoom o Tealca, con guía de seguimiento.",
    intro: [
      "Ciudad Guayana es una plaza de empresa y de familia: los pedidos llegan tanto de hogares de Puerto Ordaz y San Félix como de empresas que buscan un detalle para su gente. El peluche grande y el cojín personalizado son los más pedidos.",
      "Producimos en Cúcuta y despachamos a todo el estado Bolívar. Te damos la guía el día del despacho y, si el pedido es para una fecha fija, ajustamos la salida del taller.",
    ],
    zones: {
      title: "Zonas de Ciudad Guayana y Bolívar",
      items: ["Alta Vista", "Puerto Ordaz centro", "San Félix", "Unare", "Ciudad Bolívar", "Upata"],
      note: "Despachamos a todo Bolívar por la misma transportadora; el tiempo depende de la ruta.",
    },
    delivery: {
      title: "Entrega en Ciudad Guayana",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos de empresa: caja rotulada y lista de contenido.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Detalles de empresa", text: "Peluches con logo para clientes y colaboradores.", href: "/empresas", cta: "Cotizar" },
      { title: "Peluche gigante", text: "El de 1 metro, el que más impresiona.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Cojines personalizados", text: "Con foto o frase para sala y oficina.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Puerto Ordaz y San Félix?", a: "Sí, a toda Ciudad Guayana por MRW, Zoom o Tealca, con guía." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora y la ruta." },
      { q: "¿Hacen pedidos de empresa?", a: "Sí, con cotización previa y factura." },
      { q: "¿Puedo personalizar con logo?", a: "Sí. Envíanos el logo en buena resolución y te mostramos la prueba." },
    ],
    nearby: ["barcelona", "caracas", "maturin"],
  },

  "san-antonio-del-tachira": {
    title: "Peluches en San Antonio del Táchira: cruce y retiro",
    description:
      "Peluches y regalos personalizados en San Antonio del Táchira. Retira en la fábrica de Cúcuta o recibe en tu casa: es la ruta más corta que tenemos.",
    h1: "Peluches y regalos personalizados en San Antonio del Táchira",
    lead: "San Antonio es la entrega más rápida que tenemos: cruzas a Cúcuta, retiras en fábrica, o coordinamos la entrega en la ciudad.",
    intro: [
      "San Antonio del Táchira está al lado de Cúcuta, y eso cambia todo: no hay que esperar transportadora. Puedes cruzar, retirar en la fábrica y volver el mismo día, o coordinar la entrega en la ciudad por WhatsApp.",
      "Es también la plaza de los revendedores que cruzan a comprar al por mayor. Manejamos peluches desde 40 cm hasta el gigante de 1 metro, cojines, cervicales y llaveros, con lista al por mayor para quien compra por volumen.",
    ],
    zones: {
      title: "Zonas de San Antonio y la frontera",
      items: ["San Antonio centro", "Barrio Obrero", "La Frontera", "Ureña", "Rubio", "Cúcuta (retiro en fábrica)"],
      note: "En el eje fronterizo coordinamos entrega directa, sin transportadora.",
    },
    delivery: {
      title: "Entrega en San Antonio",
      points: [
        "Retiro en fábrica en Cúcuta, sin costo de envío.",
        "Entrega coordinada por WhatsApp en San Antonio y Ureña.",
        "Si el modelo no está en el taller, se fabrica y se avisa.",
        "Al por mayor: retiro con la lista confirmada.",
      ],
      note: "Confirma la hora por WhatsApp antes de cruzar: el taller atiende pedidos ya confirmados.",
    },
    angles: [
      { title: "Retiro en fábrica", text: "Cruzas a Cúcuta y te llevas el pedido el mismo día.", href: "/contacto", cta: "Coordinar" },
      { title: "Al por mayor", text: "Para revendedores del eje fronterizo.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Peluches y cojines", text: "Desde 40 cm hasta el gigante de 1 metro.", href: "/peluches", cta: "Ver peluches" },
    ],
    faqs: [
      { q: "¿Puedo retirar en Cúcuta?", a: "Sí. Coordinas por WhatsApp y retiras en la fábrica sin costo de envío." },
      { q: "¿Entregan en San Antonio?", a: "Sí, coordinamos entrega en San Antonio y Ureña directamente por WhatsApp." },
      { q: "¿Cuánto tarda?", a: "Si el modelo está disponible, el mismo día; si hay que fabricarlo, unos días." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y retiro en fábrica." },
    ],
    nearby: ["san-cristobal", "rubio", "cucuta"],
  },

  capacho: {
    title: "Peluches en Capacho, Táchira: entrega en el municipio Independencia",
    description:
      "Peluches, cojines y regalos personalizados en Capacho Nuevo y Capacho Viejo. Entrega coordinada en el municipio Independencia y despacho a todo el Táchira por MRW.",
    h1: "Peluches y regalos en Capacho, Táchira",
    lead: "Capacho Nuevo está a minutos de San Cristóbal y a un paso de la frontera: por eso aquí el pedido se coordina por WhatsApp, sin esperar transportadora.",
    intro: [
      "Capacho es el municipio Independencia del Táchira, con Capacho Nuevo como capital y Capacho Viejo al lado, en el municipio Libertad. Está a 1.285 metros sobre el nivel del mar, en plena cordillera, y el área metropolitana de San Cristóbal queda a pocos minutos: Peribeca a 3,5 km y Palmira a 9,1 km. Por eso el pedido se puede coordinar en la zona sin depender de una transportadora, y lo que va al resto del estado sale por MRW con guía.",
      "Los pedidos de Capacho se parecen a los del resto del Táchira: peluches para cumpleaños y baby showers, cojines con mensaje para el Día de la Madre y Amor y Amistad, y detalles para grados. También atendemos tiendas y revendedores del municipio con precio al por mayor, que recogen en Rubio o reciben en su local.",
    ],
    zones: {
      title: "Zonas donde entregamos en Capacho",
      items: ["Capacho Nuevo (casco central)", "Capacho Viejo", "Peribeca", "Palmira", "Resto del municipio Independencia", "Área metropolitana de San Cristóbal"],
      note: "En Capacho y en el área metropolitana de San Cristóbal coordinamos la entrega directo por WhatsApp, sin costo de transportadora.",
    },
    delivery: {
      title: "Cómo llega el pedido a Capacho",
      points: [
        "Capacho Nuevo y Capacho Viejo: entrega coordinada por WhatsApp.",
        "Peribeca, Palmira y el resto del municipio: acordamos punto y hora.",
        "Resto del Táchira: MRW, Zoom o Tealca desde Cúcuta, con número de guía.",
        "También puedes retirar en la sucursal de Rubio o en la fábrica de Cúcuta.",
      ],
      note: "El envío se cotiza según la ciudad y se suma al total del pedido.",
    },
    angles: [
      {
        title: "Peluches de 40 cm a 1 metro",
        text: "Los mismos tamaños y precios que en el resto del catálogo, con entrega en Capacho.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Cojines con mensaje",
        text: "Para cumpleaños, Día de la Madre y Amor y Amistad, con el texto que elijas.",
        href: "/cojines",
        cta: "Ver cojines",
      },
      {
        title: "Precio al por mayor",
        text: "Para tiendas y revendedores del municipio Independencia y de todo el Táchira.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
    ],
    faqs: [
      {
        q: "¿Entregan a domicilio en Capacho?",
        a: "Sí. En Capacho Nuevo, Capacho Viejo y el resto del municipio Independencia coordinamos la entrega por WhatsApp, sin transportadora.",
      },
      {
        q: "¿Cuánto tarda un pedido a Capacho?",
        a: "En la zona se coordina en pocos días según disponibilidad del modelo. Si el peluche hay que pedirlo a la fábrica de Cúcuta, se avisa la fecha antes de confirmar.",
      },
      {
        q: "¿Puedo retirar en vez de esperar la entrega?",
        a: "Sí, en la sucursal de Rubio o en la fábrica de Cúcuta. Escribes primero por WhatsApp y confirmamos disponibilidad y hora.",
      },
      {
        q: "¿Venden al por mayor en Capacho?",
        a: "Sí, con lista al por mayor por volumen, para tiendas y revendedores del municipio.",
      },
    ],
    nearby: ["san-cristobal", "rubio", "san-antonio-del-tachira"],
  },

  tachira: {
    title: "Peluches en el Táchira: entrega en todo el estado",
    description:
      "Peluches, cojines y regalos personalizados para todo el Táchira: entrega coordinada en San Cristóbal, Rubio y Capacho, y despacho por MRW a los 29 municipios.",
    h1: "Peluches y regalos para todo el Táchira",
    lead: "El Táchira es nuestra casa: fábrica en Cúcuta, sucursal en Rubio y entrega coordinada en el área metropolitana de San Cristóbal.",
    intro: [
      "El Táchira es un estado de la región andina de Venezuela, con San Cristóbal como capital y 29 municipios. Limita al oeste con el departamento colombiano de Norte de Santander, y esa frontera es lo que hace corto el camino de un pedido: la fábrica está en Cúcuta, del otro lado.",
      "Desde ahí sale lo que se entrega en el área metropolitana de San Cristóbal y en Rubio, y lo que se despacha por MRW, Zoom o Tealca al resto del estado. Para tiendas y revendedores hay lista al por mayor con retiro en Rubio o entrega en el local.",
    ],
    zones: {
      title: "Zonas del Táchira donde entregamos",
      items: ["San Cristóbal y su área metropolitana", "Rubio (sucursal)", "Capacho Nuevo y Capacho Viejo", "San Antonio del Táchira y Ureña", "Táriba y Cordero", "La Grita, Colón y el resto de los municipios"],
      note: "Fuera del área metropolitana el pedido va por transportadora, con número de guía para seguirlo.",
    },
    delivery: {
      title: "Entrega en el estado",
      points: [
        "Área metropolitana de San Cristóbal: entrega coordinada por WhatsApp.",
        "Rubio: retiro en la sucursal o entrega local.",
        "Resto del estado: MRW, Zoom o Tealca desde Cúcuta.",
        "Desde Cúcuta también puedes retirar en la fábrica si cruzas la frontera.",
      ],
      note: "El envío se cotiza según la ciudad y se suma al total; conviene pedirlo con días de anticipación en temporada.",
    },
    angles: [
      {
        title: "Peluches de 40 cm a 1 metro",
        text: "El catálogo completo, con entrega en el Táchira y precio al por mayor para tiendas.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Ventas al mayor en el Táchira",
        text: "Para revendedores de San Cristóbal, Rubio, Capacho y San Antonio.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Envíos y transportadoras",
        text: "Tiempos reales por transportadora y qué pasa si el pedido va al interior.",
        href: "/envios",
        cta: "Ver envíos",
      },
    ],
    faqs: [
      {
        q: "¿A qué ciudades del Táchira entregan?",
        a: "A todo el estado: entrega coordinada en San Cristóbal y su área metropolitana, retiro en la sucursal de Rubio, y despacho por transportadora a los demás municipios.",
      },
      {
        q: "¿Cuánto tarda el envío dentro del Táchira?",
        a: "En el área metropolitana se coordina por WhatsApp en pocos días. Por transportadora desde Cúcuta, el plazo habitual es de 5 a 10 días hábiles según la empresa y la ruta.",
      },
      {
        q: "¿Tienen sucursal en el estado?",
        a: "Sí, en Rubio. Allí puedes retirar tu pedido o coordinar la entrega en la zona.",
      },
      {
        q: "¿Venden al por mayor a tiendas del Táchira?",
        a: "Sí. Hay lista al por mayor por volumen, con retiro en Rubio o entrega en tu local.",
      },
    ],
    nearby: ["san-cristobal", "rubio", "capacho", "san-antonio-del-tachira", "cucuta"],
  },
}

// Contenido propio de ciudades, tanda 2 (archivo nuevo: el editor web de GitHub
// no registra bien los cambios en archivos grandes ya existentes).
import type { CityContent } from "./cities-content"

export const rest2CityContent: Record<string, CityContent> = {
  manizales: {
    title: "Peluches y regalos con entrega en Manizales",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Manizales y el norte del eje cafetero. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Manizales",
    lead: "Manizales recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía y empaque reforzado.",
    intro: [
      "Manizales es plaza de regalo con nombre: cumpleaños, grados y baby showers, mucho de eso movido por estudiantes y por familias que celebran a distancia. El cojín personalizado también se pide bastante, sobre todo para sala y para el carro.",
      "Producimos en Cúcuta y despachamos a Manizales, Villamaría y el norte del eje cafetero. Si el pedido es para una fecha fija, avísanos al cotizar y programamos la salida del taller con margen.",
    ],
    zones: {
      title: "Zonas de Manizales y Caldas",
      items: ["Centro", "El Cable", "Palermo", "Chipre", "Villamaría", "La Enea"],
      note: "Despachamos a todo Caldas por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Manizales",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado para que el peluche conserve la forma.",
      ],
      note: "Para grados y temporadas, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches para grados", text: "Con nombre bordado y toga, para celebrar.", href: "/cumpleanos", cta: "Ver ideas" },
      { title: "Cojines personalizados", text: "Con foto o frase, el regalo que se queda en casa.", href: "/cojines", cta: "Ver cojines" },
      { title: "Baby shower", text: "Peluches suaves y lavables con el nombre del bebé.", href: "/baby-shower", cta: "Ver baby shower" },
    ],
    faqs: [
      { q: "¿Envían a Manizales?", a: "Sí, a Manizales y a todo Caldas por Interrapidísimo o Servientrega, con guía." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hacen peluches para grados?", a: "Sí, con nombre bordado y toga. Si nos das la fecha, programamos el despacho." },
      { q: "¿Hay mínimo de compra?", a: "Para regalos al detal no. Para pedidos de empresa se cotiza por volumen." },
    ],
    nearby: ["pereira", "armenia", "medellin"],
  },

  ibague: {
    title: "Peluches y regalos con entrega en Ibagué",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Ibagué y el Tolima. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Ibagué",
    lead: "Ibagué recibe nuestros pedidos en 3 a 5 días hábiles, con guía de Interrapidísimo o Servientrega.",
    intro: [
      "Ibagué tiene un cliente que se repite: el estudiante y la familia que celebra. Los pedidos más comunes son el peluche mediano con nombre, el arreglo con peluche y los detalles para grupos de estudio o de trabajo.",
      "Producimos en Cúcuta y despachamos a Ibagué y al resto del Tolima. Como el trayecto es corto, casi siempre llega dentro de la semana siguiente al despacho.",
    ],
    zones: {
      title: "Zonas de Ibagué y el Tolima",
      items: ["Centro", "Picaleña", "El Jordán", "Belén", "Interlaken", "Espinal"],
      note: "Despachamos a todo el Tolima por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Ibagué",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque individual si el pedido es para varias personas.",
      ],
      note: "Para grupos grandes, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches personalizados", text: "Con nombre, fecha o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
      { title: "Arreglos con peluche", text: "Peluche más detalles, armado para regalar.", href: "/regalos-y-arreglos", cta: "Ver arreglos" },
      { title: "Detalles de empresa", text: "Peluches con logo para clientes y equipo.", href: "/empresas", cta: "Cotizar" },
    ],
    faqs: [
      { q: "¿Envían a Ibagué?", a: "Sí, a Ibagué y a todo el Tolima por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Puedo personalizar con el nombre?", a: "Sí, con bordado o tarjeta con mensaje." },
      { q: "¿Hay precio al por mayor?", a: "Sí, para tiendas y revendedores, con cotización previa." },
    ],
    nearby: ["pereira", "bogota", "manizales"],
  },

  villavicencio: {
    title: "Peluches y regalos con entrega en Villavicencio",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Villavicencio y el Meta. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Villavicencio",
    lead: "Villavicencio y el Meta reciben pedidos en 3 a 5 días hábiles, con guía y empaque reforzado.",
    intro: [
      "Villavicencio es la puerta del llano y su comercio pide regalo para cumpleaños, grados y baby showers, además de detalles para empresas del sector agro y de servicios. El peluche grande se pide mucho para sorprender en casa.",
      "Producimos en Cúcuta y despachamos a Villavicencio, Acacías y Restrepo. Como el trayecto es largo, reforzamos el empaque y te damos la guía el mismo día del despacho.",
    ],
    zones: {
      title: "Zonas de Villavicencio y el Meta",
      items: ["Centro", "Barzal Alto", "La Esperanza", "Porfía", "Catama", "Acacías"],
      note: "Despachamos a todo el Meta por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Villavicencio",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado por el trayecto.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluche gigante", text: "El de 1 metro, el que más se pide para sorprender.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Regalos para grados", text: "Peluches con nombre y toga.", href: "/cumpleanos", cta: "Ver ideas" },
      { title: "Cojines y cervicales", text: "Detalle útil para sala, oficina y carro.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Villavicencio?", a: "Sí, a Villavicencio y a todo el Meta por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿El peluche llega bien empacado?", a: "Sí, reforzamos la caja por el trayecto y el peluche va protegido." },
      { q: "¿Hacen pedidos para empresas?", a: "Sí, con cotización previa y factura electrónica." },
    ],
    nearby: ["bogota", "tunja", "yopal"],
  },

  pasto: {
    title: "Peluches y regalos con entrega en Pasto",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Pasto y Nariño. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Pasto",
    lead: "Pasto recibe pedidos en 3 a 5 días hábiles. También despachamos a Ipiales y al resto de Nariño.",
    intro: [
      "Pasto es una plaza de comercio de frontera y de familia. Se pide peluche para cumpleaños y baby showers, y también al por mayor para tiendas que revenden hacia Ipiales y el sur.",
      "Producimos en Cúcuta y despachamos a Pasto, Ipiales y Túquerres. El clima frío hace que el cojín y el peluche de felpa gruesa sean los más pedidos.",
    ],
    zones: {
      title: "Zonas de Pasto y Nariño",
      items: ["Centro", "Torobajo", "Champagnat", "La Carolina", "Ipiales", "Túquerres"],
      note: "Despachamos a todo Nariño por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Pasto",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Al por mayor para revender", text: "Para tiendas de Pasto e Ipiales.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Peluches de felpa", text: "Suaves y lavables, para el clima frío.", href: "/peluches", cta: "Ver peluches" },
      { title: "Cojines", text: "Con diseño propio, para sala y cama.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Pasto?", a: "Sí, a Pasto y a todo Nariño por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en Ipiales?", a: "Sí, y también en Túquerres, por la misma transportadora." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
    ],
    nearby: ["cali", "popayan", "bogota"],
  },

  monteria: {
    title: "Peluches y regalos con entrega en Montería",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Montería y Córdoba. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Montería",
    lead: "Montería recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía de seguimiento.",
    intro: [
      "Montería es una plaza de regalo familiar y de comercio: peluches para cumpleaños y baby showers, y pedidos al por mayor de tiendas que revenden en el departamento. El peluche grande se pide mucho para sorprender.",
      "Producimos en Cúcuta y despachamos a Montería, Cereté y Sahagún. El clima cálido hace que los cojines y cervicales de tela lavable se pidan tanto como el peluche.",
    ],
    zones: {
      title: "Zonas de Montería y Córdoba",
      items: ["Centro", "La Granja", "Cantaclaro", "Monteverde", "Los Garzones", "Cereté"],
      note: "Despachamos a todo Córdoba por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Montería",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Peluche gigante", text: "El de 1 metro para cumpleaños y sorpresas.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Al por mayor", text: "Precio por volumen para tiendas de Córdoba.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines y cervicales", text: "Tela lavable para el clima cálido.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Montería?", a: "Sí, a Montería y a todo Córdoba por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
      { q: "¿Los cojines aguantan el calor?", a: "Sí, son de tela hipoalergénica, lavable y no se destiñen." },
    ],
    nearby: ["sincelejo", "cartagena", "medellin"],
  },

  barinas: {
    title: "Peluches y regalos con entrega en Barinas",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Barinas por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Barinas",
    lead: "Barinas recibe nuestros pedidos por MRW, Zoom o Tealca en 5 a 10 días hábiles, con guía para seguir el paquete.",
    intro: [
      "Barinas es plaza de familia y de comercio llanero: el regalo de cumpleaños y el detalle de Navidad mandan, y hay una red de tiendas que compra al por mayor para revender en el estado.",
      "Producimos en Cúcuta y despachamos a Barinas, Alto Barinas y el resto del estado. Te damos la guía el día del despacho y, si el pedido es por volumen, va con lista de contenido.",
    ],
    zones: {
      title: "Zonas de Barinas",
      items: ["Centro", "Alto Barinas", "El Carmen", "Ribereña", "Barinitas", "Sabaneta"],
      note: "Despachamos a todo el estado por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Barinas",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para diciembre, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Regalo de Navidad", text: "El detalle que se abre el 24 aunque estés lejos.", href: "/navidad", cta: "Ver Navidad" },
      { title: "Al por mayor", text: "Para tiendas y revendedores del estado.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Peluches personalizados", text: "Con nombre o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
    ],
    faqs: [
      { q: "¿Envían a Barinas?", a: "Sí, a Barinas y a todo el estado por MRW, Zoom o Tealca." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
      { q: "¿Puedo combinar peluches y cojines?", a: "Sí, sale todo en un mismo despacho con lista de contenido." },
    ],
    nearby: ["merida", "san-cristobal", "maracaibo"],
  },

  maturin: {
    title: "Peluches y regalos con entrega en Maturín",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Maturín y Monagas por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Maturín",
    lead: "Maturín y Monagas reciben pedidos por MRW, Zoom o Tealca en 5 a 10 días hábiles, con guía de seguimiento.",
    intro: [
      "Maturín pide regalo para cumpleaños y para el detalle de empresa: es una ciudad de trabajo donde el peluche con logo y el cojín personalizado tienen salida, además del regalo familiar clásico.",
      "Producimos en Cúcuta y despachamos a Maturín y al resto de Monagas. Como el trayecto es largo, reforzamos el empaque y te damos la guía el mismo día del despacho.",
    ],
    zones: {
      title: "Zonas de Maturín y Monagas",
      items: ["Centro", "Los Guaritos", "La Floresta", "Tipuro", "Punta de Mata", "Caripito"],
      note: "Despachamos a todo Monagas por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Maturín",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos de empresa: caja rotulada y lista de contenido.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Detalles de empresa", text: "Peluches con logo para clientes y equipo.", href: "/empresas", cta: "Cotizar" },
      { title: "Peluche gigante", text: "El de 1 metro para sorprender.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Cojines personalizados", text: "Con foto o frase, para sala y oficina.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Maturín?", a: "Sí, a Maturín y a todo Monagas por MRW, Zoom o Tealca." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora." },
      { q: "¿Hacen pedidos de empresa?", a: "Sí, con cotización previa y factura." },
      { q: "¿El peluche llega bien empacado?", a: "Sí, reforzamos la caja por el trayecto." },
    ],
    nearby: ["ciudad-guayana", "barcelona", "caracas"],
  },

  "los-teques": {
    title: "Peluches y regalos con entrega en Los Teques",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Los Teques y los Altos Mirandinos por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos personalizados en Los Teques",
    lead: "Los Altos Mirandinos (Los Teques, Carrizal, San Antonio) reciben pedidos en 5 a 10 días hábiles.",
    intro: [
      "Los Teques y los Altos Mirandinos son zona dormitorio de Caracas: mucha familia, mucho cumpleaños y un comercio pequeño que compra al por menor y algo al por mayor. El regalo personalizado es lo que más sale.",
      "Producimos en Cúcuta y despachamos a Los Teques, Carrizal, San Antonio de los Altos y San Diego de los Altos por MRW, Zoom o Tealca, con guía para seguir el paquete.",
    ],
    zones: {
      title: "Zonas de los Altos Mirandinos",
      items: ["Los Teques centro", "El Paso", "Carrizal", "San Antonio de los Altos", "San Diego de los Altos", "Cúa"],
      note: "También despachamos a Caracas por la misma ruta.",
    },
    delivery: {
      title: "Entrega en Los Teques",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Si el regalo es sorpresa, no incluimos precio en la caja.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches personalizados", text: "Con nombre, fecha o mensaje.", href: "/peluches", cta: "Ver peluches" },
      { title: "Cumpleaños a distancia", text: "El detalle que llega a la casa del destinatario.", href: "/cumpleanos", cta: "Ver ideas" },
      { title: "Cojines", text: "Con foto o frase, para sala y cuarto.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Los Teques?", a: "Sí, a Los Teques y a los Altos Mirandinos por MRW, Zoom o Tealca." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora." },
      { q: "¿Entregan en Caracas también?", a: "Sí, la misma transportadora cubre Caracas." },
      { q: "¿Puedo enviar como sorpresa?", a: "Sí. No incluimos factura ni precio dentro de la caja." },
    ],
    nearby: ["caracas", "maracay", "valencia"],
  },
}

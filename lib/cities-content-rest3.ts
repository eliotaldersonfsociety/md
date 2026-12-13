// Contenido propio de ciudades, tanda 3.
import type { CityContent } from "./cities-content"

export const rest3CityContent: Record<string, CityContent> = {
  sincelejo: {
    title: "Peluches y regalos con entrega en Sincelejo",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Sincelejo y Sucre. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Sincelejo",
    lead: "Sincelejo recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía de seguimiento.",
    intro: [
      "Sincelejo es plaza de comercio y de familia: el regalo de cumpleaños y el baby shower son la compra más común, y hay tiendas que compran al por mayor para revender en las sabanas de Sucre.",
      "Producimos en Cúcuta y despachamos a Sincelejo, Corozal y Sampués. El clima cálido hace que el cojín y el cervical de tela lavable se pidan tanto como el peluche.",
    ],
    zones: {
      title: "Zonas de Sincelejo y Sucre",
      items: ["Centro", "La Pajuela", "Santander", "El Cortijo", "Corozal", "Sampués"],
      note: "Despachamos a todo Sucre por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Sincelejo",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Al por mayor", text: "Precio por volumen para tiendas de Sucre.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Baby shower", text: "Peluches suaves y lavables con el nombre del bebé.", href: "/baby-shower", cta: "Ver baby shower" },
      { title: "Cojines y cervicales", text: "Tela lavable para el calor.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Sincelejo?", a: "Sí, a Sincelejo y a todo Sucre por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
      { q: "¿Puedo pedir factura?", a: "Sí, emitimos factura electrónica con tus datos fiscales." },
    ],
    nearby: ["monteria", "cartagena", "valledupar"],
  },

  popayan: {
    title: "Peluches y regalos con entrega en Popayán",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Popayán y el Cauca. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Popayán",
    lead: "Popayán recibe pedidos en 3 a 5 días hábiles. También despachamos al resto del Cauca.",
    intro: [
      "Popayán es ciudad universitaria y de familia: el regalo con nombre para cumpleaños, grados y baby showers es lo que más se pide, y el peluche mediano es el formato que más sale.",
      "Producimos en Cúcuta y despachamos a Popayán, Timbío y el norte del Cauca. Si el pedido es para una fecha fija, avísanos al cotizar y programamos la salida del taller.",
    ],
    zones: {
      title: "Zonas de Popayán y el Cauca",
      items: ["Centro Histórico", "El Modelo", "La Esmeralda", "Pandiguando", "Timbío", "Santander de Quilichao"],
      note: "Despachamos a todo el Cauca por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Popayán",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado para que el peluche conserve la forma.",
      ],
      note: "Para grados y temporadas, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches para grados", text: "Con nombre bordado y toga.", href: "/cumpleanos", cta: "Ver ideas" },
      { title: "Peluches personalizados", text: "Nombre, fecha o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
      { title: "Cojines", text: "Con diseño propio, para sala y cuarto.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Popayán?", a: "Sí, a Popayán y a todo el Cauca por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hacen peluches para grados?", a: "Sí, con nombre bordado y toga; si nos das la fecha, programamos el despacho." },
      { q: "¿Hay mínimo de compra?", a: "Para regalos al detal no. Para pedidos de empresa se cotiza por volumen." },
    ],
    nearby: ["cali", "pasto", "neiva"],
  },

  tunja: {
    title: "Peluches y regalos con entrega en Tunja",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Tunja y Boyacá. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Tunja",
    lead: "Tunja recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía y empaque reforzado.",
    intro: [
      "Tunja es ciudad estudiantil y de clima frío: el peluche de felpa y el cojín son los que más se piden, sobre todo para cumpleaños y para regalar en grados.",
      "Producimos en Cúcuta y despachamos a Tunja, Duitama, Sogamoso y Villa de Leyva. Si el pedido va para una fecha de grado, avísanos y programamos el despacho con margen.",
    ],
    zones: {
      title: "Zonas de Tunja y Boyacá",
      items: ["Centro Histórico", "El Dorado", "La Granja", "Duitama", "Sogamoso", "Villa de Leyva"],
      note: "Despachamos a todo Boyacá por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Tunja",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado para el trayecto.",
      ],
      note: "Para grados y temporadas, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches de felpa", text: "Suaves y lavables, para el clima frío.", href: "/peluches", cta: "Ver peluches" },
      { title: "Peluches para grados", text: "Con nombre bordado y toga.", href: "/cumpleanos", cta: "Ver ideas" },
      { title: "Cojines", text: "Con diseño propio, para cama y sala.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Tunja?", a: "Sí, a Tunja y a todo Boyacá por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en Duitama y Sogamoso?", a: "Sí, y también en Villa de Leyva, por la misma transportadora." },
      { q: "¿Puedo personalizar con nombre?", a: "Sí, con bordado o tarjeta con mensaje." },
    ],
    nearby: ["bogota", "villavicencio", "bucaramanga"],
  },

  neiva: {
    title: "Peluches y regalos con entrega en Neiva",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Neiva y el Huila. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Neiva",
    lead: "Neiva recibe pedidos en 3 a 5 días hábiles, con guía de Interrapidísimo o Servientrega.",
    intro: [
      "Neiva es plaza de comercio y de familia: el peluche para cumpleaños y el arreglo con peluche son la compra más común, y hay tiendas que compran al por mayor para revender en el Huila.",
      "Producimos en Cúcuta y despachamos a Neiva, Garzón y Pitalito. El clima cálido hace que el cojín de tela lavable se pida tanto como el peluche.",
    ],
    zones: {
      title: "Zonas de Neiva y el Huila",
      items: ["Centro", "Las Granjas", "Ipanema", "Buganviles", "Garzón", "Pitalito"],
      note: "Despachamos a todo el Huila por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Neiva",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Arreglos con peluche", text: "Peluche más detalles, armado para regalar.", href: "/regalos-y-arreglos", cta: "Ver arreglos" },
      { title: "Al por mayor", text: "Para tiendas y revendedores del Huila.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines", text: "Tela lavable para el calor.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Neiva?", a: "Sí, a Neiva y a todo el Huila por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
      { q: "¿Puedo combinar peluches y cojines?", a: "Sí, sale todo en un mismo despacho con lista de contenido." },
    ],
    nearby: ["popayan", "ibague", "bogota"],
  },

  armenia: {
    title: "Peluches y regalos con entrega en Armenia y el Quindío",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Armenia, Salento y el Quindío. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Armenia",
    lead: "Armenia y el Quindío reciben pedidos en 3 a 5 días hábiles, con guía y empaque reforzado.",
    intro: [
      "Armenia vive del café y del visitante: hay hoteles, fincas y tiendas de Salento y Filandia que compran peluches para vitrina y para el turista, además del regalo familiar de cumpleaños.",
      "Producimos en Cúcuta y despachamos a Armenia, Calarcá, Salento y Filandia. Si el pedido es para un hotel o una tienda, va con rótulo y lista de contenido.",
    ],
    zones: {
      title: "Zonas de Armenia y el Quindío",
      items: ["Centro", "Laureles", "El Bosque", "Calarcá", "Salento", "Filandia"],
      note: "Despachamos a todo el Quindío por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Armenia",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos de hotel o tienda: caja rotulada y lista de contenido.",
      ],
      note: "En temporada de cosecha y vacaciones, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Hoteles y tiendas", text: "Peluches por volumen para vitrina y habitación.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines con foto", text: "El regalo más pedido en el eje cafetero.", href: "/cojines", cta: "Ver cojines" },
      { title: "Peluche gigante", text: "El de 1 metro para sorprender.", href: "/peluches-gigantes", cta: "Ver gigantes" },
    ],
    faqs: [
      { q: "¿Envían a Armenia?", a: "Sí, a Armenia y a todo el Quindío por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en Salento y Filandia?", a: "Sí, por la misma transportadora, con guía de seguimiento." },
      { q: "¿Hay precio al por mayor?", a: "Sí, para hoteles, tiendas y revendedores, con cotización previa." },
    ],
    nearby: ["pereira", "manizales", "cali"],
  },

  valledupar: {
    title: "Peluches y regalos con entrega en Valledupar",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Valledupar y el Cesar. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Valledupar",
    lead: "Valledupar recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía de seguimiento.",
    intro: [
      "Valledupar es plaza de familia y de comercio: el regalo de cumpleaños y el detalle de fin de año son la compra más común, y hay tiendas que compran al por mayor para revender en el Cesar.",
      "Producimos en Cúcuta y despachamos a Valledupar, Aguachica y Codazzi. El clima cálido hace que el cojín y el cervical de tela lavable se pidan tanto como el peluche.",
    ],
    zones: {
      title: "Zonas de Valledupar y el Cesar",
      items: ["Centro", "Los Olivos", "La Nevada", "Aguachica", "Codazzi", "La Paz"],
      note: "Despachamos a todo el Cesar por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Valledupar",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para diciembre, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Regalo de Navidad", text: "El detalle que se abre el 24.", href: "/navidad", cta: "Ver Navidad" },
      { title: "Al por mayor", text: "Para tiendas y revendedores del Cesar.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines y cervicales", text: "Tela lavable para el calor.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Valledupar?", a: "Sí, a Valledupar y a todo el Cesar por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
      { q: "¿Puedo pedir factura?", a: "Sí, emitimos factura electrónica con tus datos fiscales." },
    ],
    nearby: ["santa-marta", "barranquilla", "monteria"],
  },

  coro: {
    title: "Peluches y regalos con entrega en Coro y Falcón",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Coro, Punto Fijo y Falcón por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos personalizados en Coro",
    lead: "Coro, Punto Fijo y el resto de Falcón reciben pedidos por MRW, Zoom o Tealca en 5 a 10 días hábiles.",
    intro: [
      "Coro es una ciudad patrimonial y de comercio tranquilo: el regalo de cumpleaños y el detalle para la familia son la compra más común, y Punto Fijo mueve además compras por volumen para tiendas.",
      "Producimos en Cúcuta y despachamos a Coro, La Vela y Punto Fijo por MRW, Zoom o Tealca, con guía para seguir el paquete.",
    ],
    zones: {
      title: "Zonas de Falcón",
      items: ["Coro centro", "La Vela de Coro", "Punto Fijo", "Dabajuro", "Churuguara", "Tucacas"],
      note: "Despachamos a todo Falcón por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Coro",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para diciembre, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluches personalizados", text: "Con nombre, fecha o mensaje.", href: "/peluches", cta: "Ver peluches" },
      { title: "Al por mayor para Punto Fijo", text: "Precio por volumen para tiendas.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines", text: "Con diseño propio, para sala y cuarto.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Coro?", a: "Sí, a Coro y a todo Falcón por MRW, Zoom o Tealca." },
      { q: "¿Cuánto tarda el envío?", a: "De 5 a 10 días hábiles según la transportadora." },
      { q: "¿Entregan en Punto Fijo?", a: "Sí, por la misma transportadora, con guía de seguimiento." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
    ],
    nearby: ["barquisimeto", "maracaibo", "valencia"],
  },

  florencia: {
    title: "Peluches y regalos con entrega en Florencia, Caquetá",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Florencia y el Caquetá. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Florencia",
    lead: "Florencia recibe pedidos en 3 a 5 días hábiles. También despachamos al resto del Caquetá.",
    intro: [
      "Florencia es la puerta del Caquetá y su comercio pide regalo para cumpleaños y baby showers, con alguna compra al por mayor de tiendas que revenden en el departamento.",
      "Producimos en Cúcuta y despachamos a Florencia, El Doncello y Puerto Rico. El trayecto es largo, así que reforzamos el empaque y te damos la guía el mismo día del despacho.",
    ],
    zones: {
      title: "Zonas de Florencia y el Caquetá",
      items: ["Centro", "La Consolata", "Los Alpes", "El Doncello", "Puerto Rico", "Belén de los Andaquíes"],
      note: "Despachamos a todo el Caquetá por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Florencia",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado por el trayecto.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Baby shower", text: "Peluches suaves y lavables con el nombre del bebé.", href: "/baby-shower", cta: "Ver baby shower" },
      { title: "Peluches personalizados", text: "Con nombre o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
      { title: "Al por mayor", text: "Para tiendas y revendedores del Caquetá.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
    ],
    faqs: [
      { q: "¿Envían a Florencia?", a: "Sí, a Florencia y a todo el Caquetá por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿El peluche llega bien empacado?", a: "Sí, reforzamos la caja por el trayecto." },
      { q: "¿Hay mínimo de compra?", a: "Para regalos al detal no. Para pedidos de empresa se cotiza por volumen." },
    ],
    nearby: ["neiva", "popayan", "villavicencio"],
  },

  riohacha: {
    title: "Peluches y regalos con entrega en Riohacha",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Riohacha y La Guajira. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Riohacha",
    lead: "Riohacha recibe pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con guía de seguimiento.",
    intro: [
      "Riohacha es plaza de familia y de comercio: el regalo de cumpleaños y el detalle para los niños son la compra más común, y hay tiendas que compran al por mayor para revender en La Guajira.",
      "Producimos en Cúcuta y despachamos a Riohacha, Maicao y Uribia. El clima cálido hace que el cojín y el cervical de tela lavable se pidan tanto como el peluche.",
    ],
    zones: {
      title: "Zonas de Riohacha y La Guajira",
      items: ["Centro", "Villa Fátima", "La Esperanza", "Maicao", "Uribia", "Dibulla"],
      note: "Despachamos a todo La Guajira por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Riohacha",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      { title: "Peluches para niños", text: "Suaves, lavables e hipoalergénicos.", href: "/peluches", cta: "Ver peluches" },
      { title: "Al por mayor", text: "Para tiendas y revendedores de La Guajira.", href: "/ventas-al-mayor", cta: "Ver al por mayor" },
      { title: "Cojines y cervicales", text: "Tela lavable para el calor.", href: "/cervicales", cta: "Ver cervicales" },
    ],
    faqs: [
      { q: "¿Envían a Riohacha?", a: "Sí, a Riohacha y a todo La Guajira por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en Maicao?", a: "Sí, y también en Uribia, por la misma transportadora." },
      { q: "¿Hay precio al por mayor?", a: "Sí, con lista por volumen y cotización previa." },
    ],
    nearby: ["valledupar", "santa-marta", "barranquilla"],
  },

  yopal: {
    title: "Peluches y regalos con entrega en Yopal",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Yopal y Casanare. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Yopal",
    lead: "Yopal recibe pedidos en 3 a 5 días hábiles. También despachamos a Aguazul y al resto de Casanare.",
    intro: [
      "Yopal es ciudad de trabajo y de familia: el regalo para cumpleaños y el detalle de empresa tienen salida, y el peluche grande se pide para sorprender en casa.",
      "Producimos en Cúcuta y despachamos a Yopal, Aguazul y Villanueva. El trayecto es largo, así que reforzamos el empaque y te damos la guía el mismo día del despacho.",
    ],
    zones: {
      title: "Zonas de Yopal y Casanare",
      items: ["Centro", "La Campiña", "Villa David", "Aguazul", "Villanueva", "Paz de Ariporo"],
      note: "Despachamos a todo Casanare por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Yopal",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Pedidos de empresa: caja rotulada y lista de contenido.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Peluche gigante", text: "El de 1 metro para sorprender.", href: "/peluches-gigantes", cta: "Ver gigantes" },
      { title: "Detalles de empresa", text: "Peluches con logo para clientes y equipo.", href: "/empresas", cta: "Cotizar" },
      { title: "Cojines", text: "Con diseño propio, para sala y oficina.", href: "/cojines", cta: "Ver cojines" },
    ],
    faqs: [
      { q: "¿Envían a Yopal?", a: "Sí, a Yopal y a todo Casanare por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Hacen pedidos de empresa?", a: "Sí, con cotización previa y factura." },
      { q: "¿El peluche llega bien empacado?", a: "Sí, reforzamos la caja por el trayecto." },
    ],
    nearby: ["villavicencio", "tunja", "bogota"],
  },

  quibdo: {
    title: "Peluches y regalos con entrega en Quibdó",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Quibdó y el Chocó. 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Quibdó",
    lead: "Quibdó recibe pedidos en 3 a 5 días hábiles. También despachamos a Istmina y al resto del Chocó.",
    intro: [
      "Quibdó es plaza de familia: el regalo de cumpleaños, el baby shower y el detalle de Navidad son la compra más común, y casi todo llega por transportadora desde el interior del país.",
      "Producimos en Cúcuta y despachamos a Quibdó, Istmina y Bahía Solano. Como el trayecto es largo, reforzamos el empaque y te damos la guía el mismo día del despacho.",
    ],
    zones: {
      title: "Zonas de Quibdó y el Chocó",
      items: ["Centro", "La Yesquita", "Medrano", "Istmina", "Bahía Solano", "Riosucio"],
      note: "Despachamos a todo el Chocó; el tiempo depende de la ruta de la transportadora.",
    },
    delivery: {
      title: "Entrega en Quibdó",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Empaque reforzado por el trayecto.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      { title: "Regalo de Navidad", text: "El detalle que se abre el 24.", href: "/navidad", cta: "Ver Navidad" },
      { title: "Baby shower", text: "Peluches suaves y lavables con el nombre del bebé.", href: "/baby-shower", cta: "Ver baby shower" },
      { title: "Peluches personalizados", text: "Con nombre o mensaje bordado.", href: "/peluches", cta: "Ver peluches" },
    ],
    faqs: [
      { q: "¿Envían a Quibdó?", a: "Sí, a Quibdó y a todo el Chocó por Interrapidísimo o Servientrega." },
      { q: "¿Cuánto tarda el envío?", a: "De 3 a 5 días hábiles después de confirmar el pedido." },
      { q: "¿Entregan en Istmina?", a: "Sí, por la misma transportadora, con guía de seguimiento." },
      { q: "¿Hay mínimo de compra?", a: "Para regalos al detal no. Para pedidos de empresa se cotiza por volumen." },
    ],
    nearby: ["medellin", "cali", "pereira"],
  },
}

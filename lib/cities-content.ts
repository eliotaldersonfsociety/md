// Contenido propio por ciudad para las plazas prioritarias.
// Cada entrada reemplaza el texto genérico de la plantilla: título, H1, introducción,
// zonas, entrega, ángulos de producto y preguntas. Si una ciudad no está aquí,
// la página sigue usando la plantilla genérica.

export interface CityAngle {
  title: string
  text: string
  href: string
  cta: string
}

export interface CityContent {
  /** Título SEO completo (sin marca: la página decide si la agrega). */
  title: string
  description: string
  h1: string
  /** Frase corta para el hero. */
  lead: string
  /** Párrafos propios de la ciudad. */
  intro: string[]
  zones: { title: string; items: string[]; note?: string }
  delivery: { title: string; points: string[]; note?: string }
  angles: CityAngle[]
  faqs: { q: string; a: string }[]
  nearby: string[]
}

export const cityContent: Record<string, CityContent> = {
  bogota: {
    title: "Peluches gigantes y regalos corporativos en Bogotá",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Bogotá. Pedidos para empresas, oficinas y eventos. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Bogotá",
    lead: "Fabricamos en Cúcuta y despachamos a Bogotá con Interrapidísimo y Servientrega: 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    intro: [
      "Bogotá es nuestra plaza de pedidos corporativos. Aquí la mayoría de los clientes no compra un peluche suelto: compra regalos para un equipo, un cierre de año, una feria o un evento de marca. Por eso en esta ciudad trabajamos sobre todo con peluches con logo, mascotas corporativas y cojines personalizados, además del peluche gigante que se pide para cumpleaños y San Valentín.",
      "Todo se produce en nuestro taller de Cúcuta y sale despachado a la dirección que nos indiques en Bogotá, sin intermediarios. Si el pedido es para una oficina, lo empacamos por persona y te enviamos la lista de empaque para que recepción no tenga que adivinar de quién es cada bolsa.",
    ],
    zones: {
      title: "Sectores de Bogotá donde más entregamos",
      items: ["Usaquén", "Chapinero y Zona Rosa", "Suba", "Teusaquillo y Salitre", "Kennedy", "Centro Internacional"],
      note: "Entregamos en toda Bogotá y en municipios vecinos como Chía, Cajicá y Soacha por la misma transportadora.",
    },
    delivery: {
      title: "Cómo llega tu pedido a Bogotá",
      points: [
        "Interrapidísimo o Servientrega, con guía para seguir el pedido.",
        "3 a 5 días hábiles después de confirmar el pago y el arte.",
        "El envío se cotiza según la dirección: la transportadora cobra según la ciudad y el peso.",
        "Pedidos grandes: despachamos por caja rotulada con el nombre de la empresa.",
      ],
      note: "Si necesitas una fecha exacta (evento, aniversario de la empresa), dínosla al cotizar y ajustamos la producción a esa fecha.",
    },
    angles: [
      {
        title: "Regalos corporativos y de fin de año",
        text: "Peluches con el logo de tu empresa, cojines y detalles para clientes y colaboradores. Se cotiza por volumen.",
        href: "/empresas",
        cta: "Ver regalos para empresas",
      },
      {
        title: "Peluche gigante para sorprender",
        text: "El de 1 metro es el que más nos piden en Bogotá para cumpleaños, aniversarios y pedidas.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Cojines y cervicales para oficina",
        text: "Cojines con diseño propio y cervicales para sillas de trabajo: el detalle útil que sí se usa.",
        href: "/cojines",
        cta: "Ver cojines",
      },
    ],
    faqs: [
      {
        q: "¿Hacen entregas en Bogotá el mismo día?",
        a: "No. Bogotá se despacha desde Cúcuta y tarda 3 a 5 días hábiles. Para una fecha puntual, avísanos al hacer el pedido y programamos el despacho.",
      },
      {
        q: "¿Puedo pedir factura electrónica para mi empresa en Bogotá?",
        a: "Sí. Emitimos factura electrónica con los datos fiscales que nos envíes, y para pedidos corporativos manejamos cotización previa.",
      },
      {
        q: "¿Empacan los regalos uno por uno para una oficina?",
        a: "Sí. Si el pedido es para varias personas, lo empacamos individualmente y te enviamos la lista de empaque para repartir.",
      },
      {
        q: "¿Cuánto cuesta el envío a Bogotá?",
        a: "Interrapidísimo o Servientrega cotizan el envío según la dirección y el peso, y se suma al total.",
      },
    ],
    nearby: ["medellin", "cali", "cartagena"],
  },

  medellin: {
    title: "Peluches personalizados en Medellín con entrega a domicilio",
    description:
      "Peluches gigantes, cojines y arreglos personalizados para Medellín y el Valle de Aburrá. Entrega a domicilio en 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Medellín",
    lead: "De nuestro taller en Cúcuta a Medellín y el Valle de Aburrá: 3 a 5 días hábiles por Interrapidísimo o Servientrega.",
    intro: [
      "En Medellín nos piden mucho regalo con nombre y fecha: peluches personalizados para cumpleaños, baby showers y aniversarios, y arreglos con peluche para sorprender a domicilio. Es una ciudad donde el detalle pesa, así que la mayoría de los pedidos salen con bordado o tarjeta con mensaje.",
      "También atendemos empresas de El Poblado y Laureles que buscan un detalle distinto para clientes o para el equipo. Producimos en Cúcuta y despachamos directo a la dirección en Medellín, Envigado, Itagüí o Bello, con guía para seguir el pedido.",
    ],
    zones: {
      title: "Zonas de Medellín y el área metropolitana",
      items: ["El Poblado", "Laureles y Estadio", "Belén", "Envigado", "Itagüí", "Bello"],
      note: "Cubrimos también Sabaneta, La Estrella y Copacabana con la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Medellín",
      points: [
        "3 a 5 días hábiles después de aprobar el diseño.",
        "Interrapidísimo o Servientrega, con número de guía.",
        "El envío se cotiza según la ciudad y el peso.",
        "Empaque reforzado para que el peluche llegue con la forma intacta.",
      ],
      note: "Si el regalo es sorpresa, no incluimos la factura dentro de la caja.",
    },
    angles: [
      {
        title: "Peluches con nombre y mensaje",
        text: "Bordado o tarjeta con el nombre, la fecha y la frase que quieras. El regalo más pedido en Medellín.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Arreglos con peluche",
        text: "Peluche más detalles armados para enviar a domicilio en el Valle de Aburrá.",
        href: "/regalos-y-arreglos",
        cta: "Ver arreglos",
      },
      {
        title: "Baby shower y recién nacido",
        text: "Peluches suaves, hipoalergénicos y lavables, con el nombre del bebé.",
        href: "/baby-shower",
        cta: "Ver baby shower",
      },
    ],
    faqs: [
      {
        q: "¿Entregan a domicilio en Medellín?",
        a: "Sí. Despachamos a cualquier dirección de Medellín y del Valle de Aburrá por Interrapidísimo o Servientrega, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda un pedido personalizado a Medellín?",
        a: "Entre 3 y 5 días hábiles después de aprobar el diseño, más el tiempo de producción si lleva bordado.",
      },
      {
        q: "¿Puedo enviar el peluche como sorpresa a otra dirección?",
        a: "Sí. Nos das la dirección de quien recibe, no incluimos la factura en la caja y te confirmamos cuando sale el despacho.",
      },
      {
        q: "¿Hacen pedidos grandes para empresas en Medellín?",
        a: "Sí, con cotización previa y factura electrónica. Los pedidos corporativos llevan logo y empaque individual.",
      },
    ],
    nearby: ["bogota", "cali", "cartagena"],
  },

  cali: {
    title: "Peluches y arreglos con entrega en Cali",
    description:
      "Peluches gigantes, cojines y arreglos personalizados para Cali y el Valle del Cauca. Entrega en 3 a 5 días hábiles. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Cali",
    lead: "Cali recibe nuestros pedidos en 3 a 5 días hábiles por Interrapidísimo o Servientrega, con envío que se cotiza según la ciudad.",
    intro: [
      "En Cali el pedido típico es el arreglo con peluche: un peluche grande acompañado de detalles para cumpleaños, aniversarios y grados. También nos buscan para baby showers y para regalos de empresa en el sur de la ciudad, donde hay más oficinas y clínicas.",
      "Fabricamos en Cúcuta y despachamos a Cali, Palmira, Yumbo y Jamundí con la misma transportadora. Cada peluche va con relleno antialérgico y tela lavable, algo que en esta ciudad nos preguntan mucho por el clima.",
    ],
    zones: {
      title: "Sectores de Cali donde entregamos",
      items: ["Granada", "San Fernando", "Ciudad Jardín", "Versalles", "Chipichape y norte", "Sur y Unidad Deportiva"],
      note: "También despachamos a Palmira, Yumbo, Jamundí y Candelaria.",
    },
    delivery: {
      title: "Entrega en Cali",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Peluches y cojines empacados para que no se deformen en el viaje.",
      ],
      note: "Para fechas especiales como Día de la Madre o San Valentín, conviene pedir con una semana de anticipación.",
    },
    angles: [
      {
        title: "Arreglos para cumpleaños y aniversarios",
        text: "Peluche grande con detalles, armado y listo para entregar.",
        href: "/regalos-y-arreglos",
        cta: "Ver arreglos",
      },
      {
        title: "Cojines y cervicales",
        text: "Cojines con diseño propio y cervicales para el calor y las sillas de oficina.",
        href: "/cervicales",
        cta: "Ver cervicales",
      },
      {
        title: "Grados y baby showers",
        text: "Peluches con toga, nombre bordado y detalles para celebrar.",
        href: "/cumpleanos",
        cta: "Ver ideas",
      },
    ],
    faqs: [
      {
        q: "¿Hacen envíos a Cali?",
        a: "Sí, a toda Cali y al Valle del Cauca por Interrapidísimo o Servientrega, con guía para seguir el pedido.",
      },
      {
        q: "¿Los peluches se pueden lavar?",
        a: "Sí. Se lavan a máquina o como prefieras; las telas son hipoalergénicas y no se destiñen.",
      },
      {
        q: "¿Puedo pedir un arreglo armado para regalar en Cali?",
        a: "Sí. Armamos el arreglo con peluche y detalles, y lo despachamos listo para entregar.",
      },
      {
        q: "¿Cuánto cuesta el envío a Cali?",
        a: "La transportadora lo cotiza según la dirección y el peso, y se suma al total.",
      },
    ],
    nearby: ["bogota", "medellin", "cartagena"],
  },

  cartagena: {
    title: "Peluches gigantes y regalos con entrega en Cartagena",
    description:
      "Peluches gigantes, cojines y regalos personalizados para Cartagena: hoteles, eventos y domicilios en Bocagrande, Manga y el Centro. El envío se cotiza según la ciudad.",
    h1: "Peluches y regalos personalizados en Cartagena",
    lead: "Despachamos a Cartagena en 3 a 5 días hábiles. Hoteles, eventos y domicilios en Bocagrande, Manga y el Centro Histórico.",
    intro: [
      "Cartagena pide dos cosas distintas. Por un lado, el peluche gigante para habitaciones, lobbies y decoración de temporada en hoteles y locales del Centro y Bocagrande. Por otro, el regalo personalizado que alguien quiere enviar a un domicilio en la ciudad, muchas veces para una fecha especial.",
      "Trabajamos con hoteles y organizadores de eventos que necesitan varios peluches iguales, y con clientes que piden uno solo. En ambos casos producimos en Cúcuta y despachamos a Cartagena con guía, para que recepción del hotel o el domicilio sepa cuándo llega.",
    ],
    zones: {
      title: "Zonas de Cartagena y la costa",
      items: ["Bocagrande", "El Laguito", "Manga", "Centro Histórico y Getsemaní", "Crespo", "Zona Norte y La Boquilla"],
      note: "También despachamos a Turbaco, Arjona y Barranquilla por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Cartagena",
      points: [
        "3 a 5 días hábiles después de confirmar el pedido.",
        "Interrapidísimo o Servientrega, con guía.",
        "El envío se cotiza según la ciudad.",
        "Para hoteles: entregamos con rótulo del establecimiento y lista de contenido.",
      ],
      note: "En temporada alta (diciembre y Semana Santa) conviene pedir con dos semanas de anticipación.",
    },
    angles: [
      {
        title: "Hoteles y decoración de temporada",
        text: "Peluches iguales por volumen para habitaciones, recepción y vitrinas.",
        href: "/empresas",
        cta: "Cotizar por volumen",
      },
      {
        title: "Peluche gigante de 1 metro",
        text: "El formato que más se pide para sorprender en Cartagena.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Regalos de Navidad y San Valentín",
        text: "Peluches y cojines para las fechas en que más se regala en la ciudad.",
        href: "/navidad",
        cta: "Ver Navidad",
      },
    ],
    faqs: [
      {
        q: "¿Entregan en hoteles de Cartagena?",
        a: "Sí. Despachamos a la dirección del hotel con rótulo del establecimiento y confirmamos la guía para que recepción reciba.",
      },
      {
        q: "¿Hacen pedidos por volumen para hoteles o locales?",
        a: "Sí, con cotización previa. Los pedidos grandes llevan precio al por mayor y empaque individual.",
      },
      {
        q: "¿Cuánto tarda el envío a Cartagena?",
        a: "De 3 a 5 días hábiles por Interrapidísimo o Servientrega, contados desde la confirmación del pedido.",
      },
      {
        q: "¿El peluche aguanta el clima de Cartagena?",
        a: "Sí. Usamos telas hipoalergénicas que se pueden lavar y no se destiñen con la humedad.",
      },
    ],
    nearby: ["bogota", "medellin", "cali"],
  },

  caracas: {
    title: "Peluches en Caracas con entrega a domicilio",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Caracas por MRW, Zoom y Tealca. Despachamos desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Caracas",
    lead: "Caracas se despacha desde Cúcuta por MRW, Zoom o Tealca: 5 a 10 días hábiles y seguimiento con la guía de la transportadora.",
    intro: [
      "En Caracas el regalo se mueve por WhatsApp y se entrega en la oficina o en el edificio. Por eso la mayoría de nuestros pedidos a la ciudad salen con el nombre bordado, la tarjeta con mensaje y la dirección exacta del destinatario, para que la transportadora no tenga que llamar dos veces.",
      "Producimos en Cúcuta y despachamos a Venezuela por MRW, Zoom y Tealca. Si el pedido va a un edificio con recepción, te pedimos el nombre de quien recibe y el piso; si va a una oficina, lo empacamos para que no se abra en el camino.",
    ],
    zones: {
      title: "Zonas de Caracas donde más entregamos",
      items: ["Chacao y Altamira", "Las Mercedes", "Sabana Grande", "La Castellana y Los Palos Grandes", "El Hatillo", "Catia y oeste"],
      note: "Despachamos a toda Caracas y a los Altos Mirandinos (Los Teques, San Antonio de los Altos).",
    },
    delivery: {
      title: "Cómo llega tu pedido a Caracas",
      points: [
        "MRW, Zoom o Tealca, según la zona y lo que prefieras.",
        "5 a 10 días hábiles después de confirmar el pedido.",
        "Te enviamos el número de guía para que sigas el paquete.",
        "Pedidos grandes: salen por caja rotulada con el nombre del destinatario.",
      ],
      note: "Los tiempos dependen de la transportadora y de la aduana. Si tu fecha es fija, dínosla al cotizar y despachamos con margen.",
    },
    angles: [
      {
        title: "Peluche gigante para sorprender",
        text: "El de 1 metro es el que más nos piden desde Caracas para cumpleaños y aniversarios.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Cojines y cervicales",
        text: "Cojines con diseño propio y cervicales: el detalle útil para la oficina o el carro.",
        href: "/cojines",
        cta: "Ver cojines",
      },
      {
        title: "Regalos para empresas",
        text: "Peluches con logo y detalles para clientes, con cotización por volumen.",
        href: "/empresas",
        cta: "Ver regalos corporativos",
      },
    ],
    faqs: [
      {
        q: "¿Hacen envíos a Caracas?",
        a: "Sí. Despachamos desde Cúcuta por MRW, Zoom o Tealca, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda un pedido a Caracas?",
        a: "Entre 5 y 10 días hábiles según la transportadora y la zona. Te confirmamos la fecha estimada al cotizar.",
      },
      {
        q: "¿Puedo pagar en dólares o bolívares?",
        a: "Escríbenos por WhatsApp y te confirmamos el total del pedido y la forma de pago antes de despachar.",
      },
      {
        q: "¿Entregan en edificios con recepción?",
        a: "Sí. Necesitamos el nombre de quien recibe, el piso y el teléfono, para que la transportadora entregue sin contratiempos.",
      },
    ],
    nearby: ["maracaibo", "valencia", "maracay", "margarita"],
  },

  maracaibo: {
    title: "Peluches y regalos con entrega en Maracaibo",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Maracaibo y el Zulia por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Maracaibo",
    lead: "Maracaibo recibe nuestros pedidos por MRW, Zoom o Tealca en 5 a 10 días hábiles, con guía para seguir el paquete.",
    intro: [
      "En Maracaibo el pedido fuerte es el peluche grande para cumpleaños y el cojín personalizado, que se usa mucho en sala y en el carro por el calor. También nos escriben empresas del norte de la ciudad para detalles de fin de año.",
      "Todo se produce en Cúcuta y sale por MRW, Zoom o Tealca. El trayecto es largo, así que empacamos con refuerzo y te damos la guía el mismo día del despacho para que puedas seguir el paquete hasta la puerta.",
    ],
    zones: {
      title: "Zonas de Maracaibo y el Zulia",
      items: ["Bella Vista", "Norte y Cotorrera", "La Limpia y La Rotaria", "Centro", "San Francisco", "Cabimas y Costa Oriental"],
      note: "Despachamos a todo el Zulia; en la Costa Oriental el tiempo depende de la ruta de la transportadora.",
    },
    delivery: {
      title: "Entrega en Maracaibo",
      points: [
        "MRW, Zoom o Tealca, con guía desde el día del despacho.",
        "5 a 10 días hábiles según transportadora y ruta.",
        "Empaque reforzado por el trayecto largo.",
        "Pedidos por volumen: caja rotulada y lista de contenido.",
      ],
      note: "Si el regalo es sorpresa, no incluimos factura ni precio dentro de la caja.",
    },
    angles: [
      {
        title: "Peluches para cumpleaños",
        text: "Desde el de 40 cm hasta el gigante de 1 metro, con nombre bordado.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Cojines y cervicales",
        text: "Los más pedidos en Maracaibo: cojín de sala y cervical para el carro.",
        href: "/cervicales",
        cta: "Ver cervicales",
      },
      {
        title: "Detalles de empresa",
        text: "Peluches con logo para clientes y colaboradores, con cotización previa.",
        href: "/empresas",
        cta: "Cotizar",
      },
    ],
    faqs: [
      {
        q: "¿Envían a Maracaibo?",
        a: "Sí, por MRW, Zoom o Tealca desde Cúcuta, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda en llegar a Maracaibo?",
        a: "De 5 a 10 días hábiles, según la transportadora y la ruta hacia el Zulia.",
      },
      {
        q: "¿El peluche llega bien empacado?",
        a: "Sí. Reforzamos la caja por el trayecto y el peluche va protegido para que conserve la forma.",
      },
      {
        q: "¿Se puede pagar contra entrega?",
        a: "Escríbenos por WhatsApp: te confirmamos las formas de pago disponibles para tu pedido antes de despachar.",
      },
    ],
    nearby: ["caracas", "valencia", "maracay"],
  },

  valencia: {
    title: "Peluches y regalos con entrega en Valencia, Carabobo",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Valencia y Carabobo por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Valencia",
    lead: "Valencia y el eje Carabobo se despachan por MRW, Zoom o Tealca en 5 a 10 días hábiles, con guía y empaque reforzado.",
    intro: [
      "Valencia es una plaza de clase media trabajadora y de empresas: se piden peluches para cumpleaños infantiles, cojines personalizados y detalles corporativos para el área industrial de Naguanagua y San Diego. Es uno de los mercados donde más se repite el pedido al por mayor para revender.",
      "Fabricamos en Cúcuta y despachamos a Valencia, Naguanagua, San Diego y Guacara con la transportadora que prefieras. Si vas a revender, te pasamos la lista al por mayor y te ayudamos a calcular cuánto invertir según el tamaño del peluche.",
    ],
    zones: {
      title: "Zonas de Valencia y Carabobo",
      items: ["El Viñedo y Prebo", "Naguanagua", "San Diego", "Centro y La Candelaria", "San José y Trigal", "Guacara y Mariara"],
      note: "Cubrimos también Puerto Cabello por la misma transportadora, con un día más de tránsito.",
    },
    delivery: {
      title: "Entrega en Valencia",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Envío y empaque reforzado para el trayecto.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para revender, pregunta por la lista al por mayor antes de armar el pedido.",
    },
    angles: [
      {
        title: "Compra al por mayor para revender",
        text: "Precios por volumen para tiendas y revendedores de Carabobo.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluches y cojines personalizados",
        text: "Con nombre, fecha o logo, desde una unidad.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Regalos para empresas",
        text: "Detalles para el equipo y para clientes del área industrial.",
        href: "/empresas",
        cta: "Cotizar",
      },
    ],
    faqs: [
      {
        q: "¿Envían a Valencia?",
        a: "Sí, a Valencia y a todo Carabobo por MRW, Zoom o Tealca, con guía para seguir el pedido.",
      },
      {
        q: "¿Hay precio al por mayor?",
        a: "Sí. Manejamos lista al por mayor por volumen; escríbenos por WhatsApp y te la enviamos.",
      },
      {
        q: "¿Cuánto tarda el envío a Valencia?",
        a: "De 5 a 10 días hábiles según la transportadora y la ruta.",
      },
      {
        q: "¿Puedo pedir varios peluches distintos en un solo envío?",
        a: "Sí. Armamos un solo despacho con todos los modelos y te enviamos la lista de contenido.",
      },
    ],
    nearby: ["caracas", "maracay", "maracaibo"],
  },

  maracay: {
    title: "Peluches y regalos con entrega en Maracay",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Maracay y Aragua por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Maracay",
    lead: "Maracay y el estado Aragua reciben pedidos en 5 a 10 días hábiles por MRW, Zoom o Tealca, con guía de seguimiento.",
    intro: [
      "Maracay combina dos clientes: la familia que busca el peluche grande para un cumpleaños y la empresa que necesita un detalle para su gente. En los últimos pedidos nos han escrito sobre todo por cojines personalizados y peluches con logo para el área industrial.",
      "Producimos en Cúcuta y despachamos a Maracay, Turmero, Cagua y La Victoria. Te damos la guía el día del despacho y, si el pedido es para una fecha fija, ajustamos la salida del taller para que llegue a tiempo.",
    ],
    zones: {
      title: "Zonas de Maracay y Aragua",
      items: ["Centro y Las Delicias", "El Limón", "San Jacinto", "Turmero", "Cagua", "La Victoria"],
      note: "Despachamos a todo Aragua por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Maracay",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado para el trayecto.",
        "Pedidos grandes: caja rotulada y lista de contenido.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Peluche gigante",
        text: "El de 1 metro para cumpleaños y sorpresas.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Cojines personalizados",
        text: "Con foto, nombre o logo, para sala y oficina.",
        href: "/cojines",
        cta: "Ver cojines",
      },
      {
        title: "Detalles de empresa",
        text: "Peluches con logo para clientes y colaboradores.",
        href: "/empresas",
        cta: "Cotizar",
      },
    ],
    faqs: [
      {
        q: "¿Envían a Maracay?",
        a: "Sí, a Maracay y a todo Aragua por MRW, Zoom o Tealca, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda el envío a Maracay?",
        a: "De 5 a 10 días hábiles, según la transportadora y la ruta.",
      },
      {
        q: "¿Puedo personalizar con el logo de mi empresa?",
        a: "Sí. Envíanos el logo en buena resolución y te mostramos la prueba antes de producir.",
      },
      {
        q: "¿Hay mínimo de compra?",
        a: "Para regalos al detal no hay mínimo. Para pedidos corporativos se cotiza por volumen.",
      },
    ],
    nearby: ["caracas", "valencia", "maracaibo"],
  },

  margarita: {
    title: "Peluches y regalos con entrega en Margarita",
    description:
      "Peluches gigantes, cojines y regalos personalizados para Margarita y Nueva Esparta: Porlamar, Pampatar y Playa El Agua. Envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos personalizados en Margarita",
    lead: "A Nueva Esparta despachamos por MRW, Zoom o Tealca en 5 a 10 días hábiles. Atendemos hoteles, tiendas y domicilios de la isla.",
    intro: [
      "Margarita vive del visitante y de la tienda: hoteles, posadas, duty free y locales de Playa El Agua y Pampatar que necesitan peluches para vitrina o para el huésped. También hay un mercado fuerte de regalo personalizado para quien quiere enviar algo a la isla desde el continente.",
      "Producimos en Cúcuta y despachamos a Nueva Esparta con la transportadora que elijas. Para pedidos de hotel o de tienda trabajamos por volumen con empaque individual; para el regalo a domicilio, con el nombre bordado y tarjeta.",
    ],
    zones: {
      title: "Zonas de Margarita y Nueva Esparta",
      items: ["Porlamar", "Pampatar", "La Asunción", "Playa El Agua", "Juan Griego", "El Valle y Guatamare"],
      note: "Cubrimos toda la isla y también Coche; el tiempo depende de la ruta marítima de la transportadora.",
    },
    delivery: {
      title: "Cómo llega tu pedido a Margarita",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles, según la ruta y la transportadora.",
        "Empaque reforzado por el trayecto y el manejo en bodega.",
        "Pedidos para hoteles o tiendas: caja rotulada y lista de contenido.",
      ],
      note: "En temporada alta de la isla (diciembre, Semana Santa y vacaciones) pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Hoteles, posadas y tiendas",
        text: "Peluches por volumen para vitrina, habitación o venta en el local.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluche gigante para regalar",
        text: "El de 1 metro, el formato que más se pide para sorprender en la isla.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Cojines y llaveros para souvenir",
        text: "Detalles de bajo costo y buena rotación para tiendas y duty free.",
        href: "/llaveros",
        cta: "Ver llaveros",
      },
    ],
    faqs: [
      {
        q: "¿Envían a Margarita?",
        a: "Sí, a toda Nueva Esparta por MRW, Zoom o Tealca desde Cúcuta, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda en llegar a la isla?",
        a: "De 5 a 10 días hábiles según la transportadora y la ruta marítima.",
      },
      {
        q: "¿Venden al por mayor a tiendas de la isla?",
        a: "Sí. Manejamos lista al por mayor por volumen; escríbenos por WhatsApp y te la enviamos.",
      },
      {
        q: "¿Pueden entregar en un hotel?",
        a: "Sí. Nos das el nombre del hotel, la dirección y quién recibe, y despachamos con rótulo del establecimiento.",
      },
    ],
    nearby: ["caracas", "maracaibo", "valencia"],
  },

  "san-cristobal": {
    title: "Peluches en San Cristóbal y todo el Táchira",
    description:
      "Fábrica de peluches en la frontera: entrega en San Cristóbal, Rubio y San Antonio, y despacho a todo el Táchira. Retiro en fábrica en Cúcuta.",
    h1: "Peluches y regalos en San Cristóbal y el Táchira",
    lead: "El Táchira es nuestra casa: sucursal en Rubio, fábrica en Cúcuta y entrega en San Cristóbal, San Antonio y todo el estado.",
    intro: [
      "El Táchira no es una plaza más para nosotros: es donde tenemos la sucursal. Desde Rubio atendemos San Cristóbal, San Antonio y los municipios del estado, y desde la fábrica de Cúcuta sale lo que se despacha al resto del país. Por eso aquí podemos ofrecer algo que no ofrecemos en otras ciudades: retiro en sucursal y entrega coordinada por WhatsApp con alguien que conoce la zona.",
      "La mayoría de los pedidos son peluches para cumpleaños, baby showers y grados, y cojines personalizados. También atendemos tiendas y revendedores del estado con precio al por mayor, que recogen en Rubio o reciben en su local.",
    ],
    zones: {
      title: "Zonas del Táchira donde entregamos",
      items: ["San Cristóbal centro y Barrio Obrero", "Pueblo Nuevo y La Concordia", "Rubio (sucursal)", "San Antonio del Táchira", "Ureña", "Táriba y Cordero"],
      note: "En el área metropolitana de San Cristóbal coordinamos la entrega directo por WhatsApp, sin transportadora.",
    },
    delivery: {
      title: "Entrega en el Táchira",
      points: [
        "San Cristóbal y área metropolitana: entrega coordinada por WhatsApp.",
        "Rubio: retiro en nuestra sucursal o entrega local.",
        "Resto del estado: MRW, Zoom o Tealca.",
        "Desde Cúcuta también puedes retirar en fábrica si cruzas la frontera.",
      ],
      note: "Para retiro en sucursal, escribe primero por WhatsApp y confirmamos disponibilidad y hora.",
    },
    angles: [
      {
        title: "Retiro en sucursal Rubio",
        text: "Pide por WhatsApp y recoge en nuestra sucursal, sin costo de envío.",
        href: "/contacto",
        cta: "Coordinar retiro",
      },
      {
        title: "Precio al por mayor para tiendas",
        text: "Para revendedores de San Cristóbal, Rubio y San Antonio.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluches para grados y baby shower",
        text: "Con nombre bordado y detalles para la fecha.",
        href: "/baby-shower",
        cta: "Ver baby shower",
      },
    ],
    faqs: [
      {
        q: "¿Tienen sucursal en el Táchira?",
        a: "Sí, en Rubio. Puedes retirar allí o coordinar entrega local por WhatsApp.",
      },
      {
        q: "¿Entregan en San Cristóbal sin transportadora?",
        a: "Sí. En San Cristóbal y su área metropolitana coordinamos la entrega directamente por WhatsApp.",
      },
      {
        q: "¿Puedo retirar en la fábrica de Cúcuta?",
        a: "Sí. Coordinamos la hora por WhatsApp y te entregamos en la fábrica, sin costo de envío.",
      },
      {
        q: "¿Venden al por mayor en el Táchira?",
        a: "Sí, con lista al por mayor por volumen y retiro en Rubio o entrega en tu local.",
      },
    ],
    nearby: ["rubio", "merida", "trujillo", "caracas"],
  },

  rubio: {
    title: "Peluches en Rubio, Táchira: retira en nuestra sucursal",
    description:
      "Peluches, cojines y regalos personalizados en Rubio, Táchira. Retira en nuestra sucursal o recibe en tu casa. Precio al por mayor para tiendas de la zona.",
    h1: "Peluches y regalos en Rubio, nuestra sucursal en el Táchira",
    lead: "Rubio es la única ciudad donde puedes retirar en sucursal. Pide por WhatsApp, confirma la hora y recoge sin costo de envío.",
    intro: [
      "En Rubio está nuestra sucursal, así que esta es la página de la casa. Aquí no hay que esperar transportadora: pides por WhatsApp, confirmamos disponibilidad y recoges, o coordinamos la entrega en el casco del pueblo. Es también el punto donde los revendedores del Táchira recogen su pedido al por mayor.",
      "Manejamos peluches desde 40 cm hasta el gigante de 1 metro, cojines, cervicales y llaveros. Si el modelo que buscas no está en la sucursal, lo pedimos a la fábrica de Cúcuta y te avisamos cuando llegue.",
    ],
    zones: {
      title: "Dónde entregamos en Rubio y alrededores",
      items: ["Rubio centro", "Barrio Nuevo", "La Inmaculada", "Bramón", "Delicias", "San Antonio del Táchira"],
      note: "Para otras zonas del Táchira coordinamos por WhatsApp o despachamos por transportadora.",
    },
    delivery: {
      title: "Retiro y entrega en Rubio",
      points: [
        "Retiro en sucursal, sin costo de envío.",
        "Entrega local coordinada por WhatsApp.",
        "Si el modelo no está en sucursal, llega desde la fábrica en Cúcuta.",
        "Al por mayor: recoges en sucursal con tu lista confirmada.",
      ],
      note: "Confirma siempre la hora por WhatsApp antes de ir: la sucursal atiende pedidos ya confirmados.",
    },
    angles: [
      {
        title: "Retiro en sucursal",
        text: "El pedido se prepara y lo recoges cuando te confirmemos.",
        href: "/contacto",
        cta: "Escribir por WhatsApp",
      },
      {
        title: "Al por mayor para revendedores",
        text: "Precio por volumen para tiendas y revendedores del Táchira.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluches y cojines personalizados",
        text: "Con nombre, fecha o logo, desde una unidad.",
        href: "/peluches",
        cta: "Ver peluches",
      },
    ],
    faqs: [
      {
        q: "¿Dónde queda la sucursal en Rubio?",
        a: "En Rubio, estado Táchira. Escríbenos por WhatsApp y te compartimos la ubicación exacta y la hora de atención.",
      },
      {
        q: "¿Puedo retirar el mismo día?",
        a: "Si el modelo está disponible en sucursal, sí, coordinando la hora por WhatsApp. Si hay que traerlo de la fábrica, toma unos días.",
      },
      {
        q: "¿Hacen entregas en Rubio?",
        a: "Sí, coordinamos entrega local en el casco de Rubio y sectores cercanos.",
      },
      {
        q: "¿Hay precio al por mayor?",
        a: "Sí, para tiendas y revendedores, con lista por volumen y retiro en sucursal.",
      },
    ],
    nearby: ["san-cristobal", "merida", "trujillo"],
  },

  merida: {
    title: "Peluches y regalos con entrega en Mérida",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Mérida y el estado por MRW, Zoom y Tealca. Despacho desde Cúcuta en 5 a 10 días hábiles.",
    h1: "Peluches y regalos personalizados en Mérida",
    lead: "Mérida recibe nuestros pedidos por MRW, Zoom o Tealca en 5 a 10 días hábiles, con guía y empaque reforzado.",
    intro: [
      "Mérida tiene un cliente que se repite: el universitario y la familia que celebra un grado. Los pedidos más comunes son el peluche mediano con nombre bordado, el arreglo con peluche y los detalles para grupos de estudio o de trabajo.",
      "Producimos en Cúcuta y despachamos a Mérida, Ejido y Tabay. Como el trayecto es largo, reforzamos el empaque y te damos la guía el mismo día del despacho. Si el pedido es para una graduación, avísanos la fecha y programamos la salida del taller con margen.",
    ],
    zones: {
      title: "Zonas de Mérida y el estado",
      items: ["Centro y La Hechicera", "Ejido", "Tabay", "El Vigía", "Mérida norte y sur", "Tovar"],
      note: "Despachamos a todo el estado Mérida por la misma transportadora.",
    },
    delivery: {
      title: "Entrega en Mérida",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora.",
        "Empaque reforzado por el trayecto.",
        "Pedidos para grados: salida programada según la fecha.",
      ],
      note: "Para grupos grandes (varios peluches iguales), pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Grados y universitarios",
        text: "Peluches con nombre y toga para celebrar la graduación.",
        href: "/cumpleanos",
        cta: "Ver ideas",
      },
      {
        title: "Peluches personalizados",
        text: "Con nombre, fecha o mensaje bordado, desde 40 cm.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Cojines y cervicales",
        text: "Para el cuarto, la sala o el carro, con diseño propio.",
        href: "/cojines",
        cta: "Ver cojines",
      },
    ],
    faqs: [
      {
        q: "¿Envían a Mérida?",
        a: "Sí, a Mérida y a todo el estado por MRW, Zoom o Tealca, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda el envío a Mérida?",
        a: "De 5 a 10 días hábiles, según la transportadora y la ruta.",
      },
      {
        q: "¿Hacen peluches para graduaciones?",
        a: "Sí, con nombre bordado y toga. Si nos das la fecha del grado, programamos el despacho con margen.",
      },
      {
        q: "¿Puedo pedir varios iguales para un grupo?",
        a: "Sí. Para grupos conviene pedir con dos semanas de margen y confirmar el diseño una sola vez.",
      },
    ],
    nearby: ["san-cristobal", "trujillo", "maracaibo"],
  },

  trujillo: {
    title: "Peluches y regalos con entrega en Trujillo, Venezuela",
    description:
      "Peluches gigantes, cojines y regalos personalizados con entrega en Valera, Boconó y todo el estado Trujillo. Despacho por MRW, Zoom y Tealca desde Cúcuta.",
    h1: "Peluches y regalos personalizados en Trujillo",
    lead: "Al estado Trujillo despachamos por MRW, Zoom o Tealca en 5 a 10 días hábiles. Valera, Boconó y Betijoque incluidos.",
    intro: [
      "En Trujillo el comercio se concentra en Valera, y desde ahí se mueve casi todo el estado. Los pedidos que más recibimos son peluches para cumpleaños y baby showers, y cojines personalizados para tiendas de Valera y Boconó que revenden.",
      "Producimos en Cúcuta y despachamos a Valera, Boconó, Betijoque y Trujillo capital con la transportadora que prefieras. Si vas a revender, te enviamos la lista al por mayor y te ayudamos a escoger los tamaños que más rotan.",
    ],
    zones: {
      title: "Zonas del estado Trujillo",
      items: ["Valera", "Boconó", "Betijoque", "Trujillo capital", "Pampán", "La Ceiba"],
      note: "Valera concentra la mayoría de las entregas; el resto del estado depende de la ruta de la transportadora.",
    },
    delivery: {
      title: "Entrega en Trujillo",
      points: [
        "MRW, Zoom o Tealca, con guía desde el despacho.",
        "5 a 10 días hábiles según la transportadora y la ruta.",
        "Empaque reforzado para el trayecto.",
        "Pedidos al por mayor: caja rotulada y lista de contenido.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Al por mayor para tiendas de Valera",
        text: "Precio por volumen para revendedores del estado.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluche gigante",
        text: "El de 1 metro, el que más se pide para sorprender.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Baby shower y recién nacido",
        text: "Peluches suaves, lavables e hipoalergénicos con el nombre del bebé.",
        href: "/baby-shower",
        cta: "Ver baby shower",
      },
    ],
    faqs: [
      {
        q: "¿Envían al estado Trujillo?",
        a: "Sí, a Valera, Boconó, Betijoque y Trujillo capital por MRW, Zoom o Tealca, con guía para seguir el pedido.",
      },
      {
        q: "¿Cuánto tarda el envío a Valera?",
        a: "De 5 a 10 días hábiles, según la transportadora y la ruta.",
      },
      {
        q: "¿Hay precio al por mayor para revender?",
        a: "Sí. Escríbenos por WhatsApp y te enviamos la lista al por mayor por volumen.",
      },
      {
        q: "¿Puedo combinar peluches y cojines en un solo pedido?",
        a: "Sí, sale todo en un mismo despacho con lista de contenido.",
      },
    ],
    nearby: ["san-cristobal", "merida", "rubio"],
  },

  miami: {
    title: "Peluches para enviar a Venezuela desde Miami",
    description:
      "Compra desde Miami y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados para tu familia, con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Miami",
    lead: "Compras desde Miami, nosotros producimos en Cúcuta y entregamos en Venezuela en 5 a 10 días hábiles. Tú coordinas el pago por WhatsApp y nosotros el envío.",
    intro: [
      "La mayoría de nuestros clientes en Miami no compran para sí mismos: compran para mamá, para los sobrinos o para la novia que sigue en Venezuela. Es el regalo de cumpleaños que no llega por correo y el detalle de Navidad que se envía desde lejos. Por eso trabajamos con la lógica del que está afuera: tú eliges, tú pagas, nosotros entregamos allá.",
      "Producimos en Cúcuta y despachamos a Caracas, Maracaibo, Valencia, Maracay, Mérida, Margarita, San Cristóbal y el resto del país por MRW, Zoom o Tealca. Tú nos das la dirección del destinatario y la fecha; nosotros te confirmamos el costo total, la transportadora y la guía para que puedas seguir el paquete desde Miami.",
    ],
    zones: {
      title: "Desde dónde nos escriben en el sur de Florida",
      items: ["Doral", "Hialeah", "Kendall", "Weston", "Orlando", "Tampa"],
      note: "Atendemos a todo Estados Unidos: el pedido se coordina por WhatsApp y se entrega en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Miami",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "Despachamos por MRW, Zoom o Tealca, con guía para seguir el pedido.",
        "5 a 10 días hábiles en Venezuela, según la ciudad y la transportadora.",
        "Te confirmamos el total y la forma de pago por WhatsApp antes de producir.",
      ],
      note: "Si el regalo es sorpresa, no incluimos precio ni factura dentro de la caja.",
    },
    angles: [
      {
        title: "Regalo para la familia en Venezuela",
        text: "Elige el peluche, dinos la dirección y nosotros lo entregamos allá.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Cumpleaños y Navidad a distancia",
        text: "Peluches con nombre y tarjeta con mensaje, entregados en la fecha.",
        href: "/navidad",
        cta: "Ver Navidad",
      },
      {
        title: "Arreglos con peluche",
        text: "Peluche más detalles, armado y listo para entregar en Venezuela.",
        href: "/regalos-y-arreglos",
        cta: "Ver arreglos",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Miami y enviar a Venezuela?",
        a: "Sí. Coordinamos todo por WhatsApp: eliges el producto, nos das la dirección en Venezuela, confirmas el pago y despachamos por MRW, Zoom o Tealca.",
      },
      {
        q: "¿Cuánto tarda en llegar a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total del pedido y las formas de pago disponibles.",
      },
      {
        q: "¿Pueden entregar en una ciudad distinta a la que yo estoy?",
        a: "Sí, la entrega se hace en la dirección de Venezuela que nos indiques, no donde estás tú.",
      },
    ],
    nearby: ["nueva-york", "houston", "caracas"],
  },

  "nueva-york": {
    title: "Peluches para enviar a Venezuela desde Nueva York",
    description:
      "Compra desde Nueva York y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Nueva York",
    lead: "Desde Queens, Brooklyn o el Bronx: tú compras acá, nosotros entregamos en Venezuela en 5 a 10 días hábiles.",
    intro: [
      "Nueva York es una de las plazas donde más nos escriben para enviar a Venezuela. El pedido típico es el peluche grande para un cumpleaños o el detalle de Navidad para la familia que quedó en Caracas, Maracay o Maracaibo. También nos buscan para baby showers y para regalos de pareja a distancia.",
      "Funciona simple: eliges el producto, nos pasas la dirección del destinatario en Venezuela y confirmas el pago por WhatsApp. Nosotros producimos en Cúcuta, despachamos por MRW, Zoom o Tealca y te damos la guía para que sigas el paquete desde acá.",
    ],
    zones: {
      title: "Desde dónde nos escriben en Nueva York",
      items: ["Queens", "Brooklyn", "El Bronx", "Manhattan", "Long Island", "Nueva Jersey"],
      note: "Atendemos a todo Estados Unidos; la entrega se hace en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Nueva York",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "MRW, Zoom o Tealca, con guía de seguimiento.",
        "5 a 10 días hábiles en Venezuela, según la ciudad.",
        "Total y forma de pago confirmados por WhatsApp antes de producir.",
      ],
      note: "Si hay una fecha exacta (cumpleaños, Navidad), dínosla al cotizar y despachamos con margen.",
    },
    angles: [
      {
        title: "Peluche gigante para sorprender",
        text: "El de 1 metro, el formato que más se pide para enviar a Venezuela.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Baby shower a distancia",
        text: "Peluches suaves y lavables con el nombre del bebé.",
        href: "/baby-shower",
        cta: "Ver baby shower",
      },
      {
        title: "Cojines personalizados",
        text: "Con foto, nombre o frase: el regalo que se queda en la sala.",
        href: "/cojines",
        cta: "Ver cojines",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Nueva York y enviar a Venezuela?",
        a: "Sí. Coordinamos por WhatsApp, confirmas el pago y despachamos a la dirección del destinatario en Venezuela.",
      },
      {
        q: "¿Cuánto tarda el envío a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total y las formas de pago disponibles.",
      },
      {
        q: "¿Puedo enviar a varias personas en distintas ciudades?",
        a: "Sí. Armamos un pedido por destinatario y te pasamos el total de cada envío.",
      },
    ],
    nearby: ["miami", "denver", "caracas"],
  },

  denver: {
    title: "Peluches para enviar a Venezuela desde Denver",
    description:
      "Compra desde Denver y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Denver",
    lead: "Desde Denver, Colorado, coordinamos el regalo y lo entregamos en Venezuela en 5 a 10 días hábiles.",
    intro: [
      "En Denver la comunidad venezolana es más pequeña que en Miami o Houston, pero compra igual: para la mamá, para los hijos, para la fecha especial. Casi todos los pedidos que recibimos desde Colorado son regalos que se envían a Venezuela, no compras para uso propio.",
      "Trabajamos igual que en el resto de Estados Unidos: eliges, nos das la dirección en Venezuela y confirmas el pago por WhatsApp. Producimos en Cúcuta y despachamos por MRW, Zoom o Tealca, con guía para que sigas el paquete desde Denver.",
    ],
    zones: {
      title: "Desde dónde nos escriben en Colorado",
      items: ["Denver", "Aurora", "Lakewood", "Centennial", "Boulder", "Colorado Springs"],
      note: "Atendemos a todo Estados Unidos; la entrega se hace en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Denver",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "MRW, Zoom o Tealca, con guía de seguimiento.",
        "5 a 10 días hábiles en Venezuela, según la ciudad.",
        "Total y forma de pago confirmados por WhatsApp antes de producir.",
      ],
      note: "Para fechas de temporada (Navidad, Día de la Madre), pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Regalo para la familia",
        text: "Peluches y cojines entregados en la dirección de tu familia en Venezuela.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Peluche gigante",
        text: "El de 1 metro, el que más impresiona cuando llega.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Detalle de Navidad",
        text: "El regalo que se abre el 24 aunque estés lejos.",
        href: "/navidad",
        cta: "Ver Navidad",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Denver y enviar a Venezuela?",
        a: "Sí. Coordinamos por WhatsApp, confirmas el pago y despachamos a la dirección del destinatario en Venezuela.",
      },
      {
        q: "¿Cuánto tarda el envío a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total y las formas de pago disponibles.",
      },
      {
        q: "¿Hay mínimo de compra?",
        a: "No. Puedes enviar un solo peluche a una sola persona en Venezuela.",
      },
    ],
    nearby: ["miami", "houston", "nueva-york"],
  },

  houston: {
    title: "Peluches para enviar a Venezuela desde Houston",
    description:
      "Compra desde Houston y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Houston",
    lead: "Houston es una de las plazas donde más nos escriben: tú compras acá, nosotros entregamos en Venezuela en 5 a 10 días hábiles.",
    intro: [
      "Houston tiene una de las comunidades venezolanas más grandes de Texas, y se nota en los pedidos: cumpleaños de hijos que están en Venezuela, regalos para los papás, detalles de Navidad para toda la familia. Es una plaza donde se compra para enviar, casi nunca para uno mismo.",
      "El proceso es el mismo que en el resto de Estados Unidos: eliges el producto, nos das la dirección del destinatario en Venezuela y confirmas el pago por WhatsApp. Producimos en Cúcuta y despachamos por MRW, Zoom o Tealca, con guía para seguir el paquete.",
    ],
    zones: {
      title: "Desde dónde nos escriben en Texas",
      items: ["Houston", "Katy", "Sugar Land", "The Woodlands", "Dallas", "Austin"],
      note: "Atendemos a todo Estados Unidos; la entrega se hace en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Houston",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "MRW, Zoom o Tealca, con guía de seguimiento.",
        "5 a 10 días hábiles en Venezuela, según la ciudad.",
        "Total y forma de pago confirmados por WhatsApp antes de producir.",
      ],
      note: "Para pedidos a varias personas, armamos un envío por destinatario y te pasamos el total de cada uno.",
    },
    angles: [
      {
        title: "Cumpleaños de los hijos a distancia",
        text: "Peluche con nombre y tarjeta, entregado en la fecha en Venezuela.",
        href: "/cumpleanos",
        cta: "Ver ideas de cumpleaños",
      },
      {
        title: "Peluche gigante",
        text: "El de 1 metro, el que más se pide para sorprender.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Arreglos con peluche",
        text: "Peluche más detalles, armado y listo para entregar.",
        href: "/regalos-y-arreglos",
        cta: "Ver arreglos",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Houston y enviar a Venezuela?",
        a: "Sí. Coordinamos por WhatsApp, confirmas el pago y despachamos a la dirección del destinatario en Venezuela.",
      },
      {
        q: "¿Cuánto tarda el envío a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total y las formas de pago disponibles.",
      },
      {
        q: "¿Puedo enviar a varias ciudades de Venezuela?",
        a: "Sí. Cada destinatario lleva su propio envío y su propia guía.",
      },
    ],
    nearby: ["dallas", "miami", "caracas"],
  },

  dallas: {
    title: "Peluches para enviar a Venezuela desde Dallas",
    description:
      "Compra desde Dallas y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Dallas",
    lead: "Desde Dallas y el Metroplex coordinamos el regalo y lo entregamos en Venezuela en 5 a 10 días hábiles.",
    intro: [
      "En Dallas el pedido se mueve por familia: los hermanos, los primos, los papás que siguen en Venezuela. Se compra para un cumpleaños o para Navidad, y se pide que llegue a una dirección específica, muchas veces con nombre bordado.",
      "Producimos en Cúcuta y despachamos a Venezuela por MRW, Zoom o Tealca. Tú confirmas el pago desde Estados Unidos por WhatsApp y nosotros te damos la guía del envío para que lo sigas desde acá.",
    ],
    zones: {
      title: "Desde dónde nos escriben en el Metroplex",
      items: ["Dallas", "Irving", "Garland", "Plano", "Fort Worth", "Arlington"],
      note: "Atendemos a todo Estados Unidos; la entrega se hace en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Dallas",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "MRW, Zoom o Tealca, con guía de seguimiento.",
        "5 a 10 días hábiles en Venezuela, según la ciudad.",
        "Total y forma de pago confirmados por WhatsApp antes de producir.",
      ],
      note: "Si el pedido es para una fecha fija, avísanos al cotizar y programamos el despacho.",
    },
    angles: [
      {
        title: "Regalo de Navidad a distancia",
        text: "Peluches y cojines que llegan a Venezuela para el 24.",
        href: "/navidad",
        cta: "Ver Navidad",
      },
      {
        title: "Peluches personalizados",
        text: "Con nombre, fecha o mensaje bordado.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Peluche gigante",
        text: "El de 1 metro para sorprender a quien está allá.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Dallas y enviar a Venezuela?",
        a: "Sí. Coordinamos por WhatsApp, confirmas el pago y despachamos a la dirección del destinatario en Venezuela.",
      },
      {
        q: "¿Cuánto tarda el envío a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total y las formas de pago disponibles.",
      },
      {
        q: "¿Puedo pedir que llegue antes de una fecha?",
        a: "Sí. Si nos das la fecha, calculamos el despacho con margen y te confirmamos si alcanza.",
      },
    ],
    nearby: ["houston", "miami", "austin"],
  },

  austin: {
    title: "Peluches para enviar a Venezuela desde Austin",
    description:
      "Compra desde Austin y entregamos en Venezuela: peluches gigantes, cojines y regalos personalizados con envío por MRW, Zoom y Tealca.",
    h1: "Peluches y regalos para enviar a Venezuela desde Austin",
    lead: "Desde Austin, Texas, coordinamos el regalo y lo entregamos en Venezuela en 5 a 10 días hábiles.",
    intro: [
      "Austin es una comunidad más nueva y más joven: venezolanos que llegaron hace pocos años y que siguen comprando para la familia que está en Venezuela. Los pedidos suelen ser peluches personalizados y detalles de cumpleaños, con mensaje incluido.",
      "Funciona igual que en el resto de Estados Unidos: eliges, nos das la dirección en Venezuela y confirmas el pago por WhatsApp. Producimos en Cúcuta y despachamos por MRW, Zoom o Tealca con guía de seguimiento.",
    ],
    zones: {
      title: "Desde dónde nos escriben en Texas",
      items: ["Austin", "Round Rock", "Cedar Park", "San Antonio", "Houston", "Dallas"],
      note: "Atendemos a todo Estados Unidos; la entrega se hace en la ciudad de Venezuela que nos indiques.",
    },
    delivery: {
      title: "Cómo funciona el envío desde Austin",
      points: [
        "Tú compras desde Estados Unidos; la entrega se hace en Venezuela.",
        "MRW, Zoom o Tealca, con guía de seguimiento.",
        "5 a 10 días hábiles en Venezuela, según la ciudad.",
        "Total y forma de pago confirmados por WhatsApp antes de producir.",
      ],
      note: "Para fechas de temporada, pide con dos semanas de margen.",
    },
    angles: [
      {
        title: "Peluches con mensaje",
        text: "Nombre, fecha o frase bordada para el regalo.",
        href: "/peluches",
        cta: "Ver peluches",
      },
      {
        title: "Cumpleaños a distancia",
        text: "El detalle que llega aunque no estés.",
        href: "/cumpleanos",
        cta: "Ver ideas",
      },
      {
        title: "Cojines personalizados",
        text: "Con foto o frase, para la sala de la familia.",
        href: "/cojines",
        cta: "Ver cojines",
      },
    ],
    faqs: [
      {
        q: "¿Puedo comprar desde Austin y enviar a Venezuela?",
        a: "Sí. Coordinamos por WhatsApp, confirmas el pago y despachamos a la dirección del destinatario en Venezuela.",
      },
      {
        q: "¿Cuánto tarda el envío a Venezuela?",
        a: "De 5 a 10 días hábiles después del despacho, según la ciudad y la transportadora.",
      },
      {
        q: "¿Cómo pago desde Estados Unidos?",
        a: "Escríbenos por WhatsApp y te confirmamos el total y las formas de pago disponibles.",
      },
      {
        q: "¿Hay mínimo de compra?",
        a: "No. Puedes enviar un solo peluche a una sola persona.",
      },
    ],
    nearby: ["houston", "dallas", "miami"],
  },
}

export function getCityContent(slug: string): CityContent | undefined {
  return cityContent[slug]
}

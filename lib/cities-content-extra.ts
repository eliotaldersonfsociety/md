// Contenido propio de Cúcuta. Va aparte porque es la plaza de la fábrica y se
// mantiene separada del archivo grande de ciudades para poder editarla sola.
import type { CityContent } from "./cities-content"
import { rest2CityContent } from "./cities-content-rest2"
import { rest3CityContent } from "./cities-content-rest3"

export const extraCityContent: Record<string, CityContent> = {
  cucuta: {
    title: "Peluches en Cúcuta: fábrica, retiro y venta al por mayor",
    description:
      "Fábrica de peluches en Cúcuta: retira en fábrica o recibe en 2 a 3 días hábiles. Peluches gigantes, cojines y regalos personalizados, al detal y al por mayor.",
    h1: "Peluches y regalos personalizados en Cúcuta",
    lead: "Aquí está la fábrica. Retiras sin costo de envío, entregamos en 2 a 3 días hábiles en la ciudad y despachamos al resto del país y a Venezuela.",
    intro: [
      "Cúcuta es nuestra casa y la plaza donde más se nos conoce. Aquí no hay transportadora de por medio si no la quieres: coordinas por WhatsApp, pasas por la fábrica y te llevas el peluche el mismo día si está disponible. Es también la ciudad donde más se compra al por mayor, porque de acá sale mercancía para revender en la frontera y en el resto del país.",
      "Producimos peluches desde 40 cm hasta el gigante de 1 metro, más cojines, cervicales y llaveros. Si buscas un modelo que no está en el taller, lo fabricamos; y si vas a revender, te pasamos la lista al por mayor y te ayudamos a escoger los tamaños que más rotan.",
    ],
    zones: {
      title: "Zonas de Cúcuta y el área metropolitana",
      items: ["Centro", "Caobos", "La Libertad", "Bellavista", "San Luis", "Colsag"],
      note: "También entregamos en Villa del Rosario, Los Patios y El Zulia, y despachamos a todo Norte de Santander.",
    },
    delivery: {
      title: "Entrega y retiro en Cúcuta",
      points: [
        "Retiro en fábrica sin costo de envío, con hora coordinada por WhatsApp.",
        "Entrega en la ciudad en 2 a 3 días hábiles.",
        "Despacho al resto de Colombia por Interrapidísimo o Servientrega.",
        "Cruce a Venezuela: coordinamos entrega en San Antonio y Rubio.",
      ],
      note: "La dirección y la hora de retiro se confirman por WhatsApp, porque el taller atiende pedidos ya confirmados.",
    },
    angles: [
      {
        title: "Compra al por mayor para revender",
        text: "Precio por volumen para tiendas y revendedores de la frontera.",
        href: "/ventas-al-mayor",
        cta: "Ver ventas al mayor",
      },
      {
        title: "Peluche gigante de 1 metro",
        text: "El formato que más se vende en Cúcuta para cumpleaños y sorpresas.",
        href: "/peluches-gigantes",
        cta: "Ver peluches gigantes",
      },
      {
        title: "Regalos para empresas de la ciudad",
        text: "Peluches con logo y detalles para clientes y colaboradores.",
        href: "/empresas",
        cta: "Ver regalos corporativos",
      },
    ],
    faqs: [
      {
        q: "¿Puedo retirar en la fábrica en Cúcuta?",
        a: "Sí. Coordinas la hora por WhatsApp y retiras sin costo de envío. Si el modelo no está en el taller, lo fabricamos y te avisamos cuando esté.",
      },
      {
        q: "¿Cuánto tarda la entrega en Cúcuta?",
        a: "De 2 a 3 días hábiles. Si el producto está disponible, se puede coordinar más rápido.",
      },
      {
        q: "¿Venden al por mayor en Cúcuta?",
        a: "Sí, con lista al por mayor por volumen y retiro en fábrica. Es la plaza donde más pedidos al por mayor tenemos.",
      },
      {
        q: "¿Entregan en Venezuela?",
        a: "Sí. Coordinamos entrega en San Antonio y Rubio, y despachamos al resto de Venezuela por MRW, Zoom o Tealca.",
      },
    ],
    nearby: ["san-cristobal", "rubio", "bogota", "medellin"],
  },
  ...rest2CityContent,
  ...rest3CityContent,
}

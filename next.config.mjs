/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Las 5 plantillas por ciudad duplicaban /ciudad/<ciudad>: se redirigen con 301.
  async redirects() {
    const slugs = 'bogota|medellin|cali|barranquilla|cartagena|bucaramanga|cucuta|pereira|manizales|ibague|santa-marta|villavicencio|pasto|monteria|sincelejo|popayan|tunja|florencia|neiva|riohacha|armenia|yopal|valledupar|quibdo|mitu|san-jose-del-guaviare|inirida|puerto-carreno|leticia|providencia|caracas|maracaibo|valencia|barquisimeto|barcelona|maracay|ciudad-guayana|san-cristobal|merida|barinas|maturin|coro|los-teques|san-fernando-de-apure|tucupita|puerto-ayacucho|san-antonio-del-tachira|rubio'
    return [
      // 17 dic 2026: Search Console marcaba 404 en URLs de producto que quedaron en
      // el sitemap viejo con la categoria equivocada (dentro de /ofertas, o con un
      // cojin/cervical colgado de /peluches). Cada una va a su ficha real.
      { source: '/peluches/cojin-:slug', destination: '/cojines/cojin-:slug', statusCode: 301 },
      { source: '/peluches/cervical-:slug', destination: '/cervicales/cervical-:slug', statusCode: 301 },
      { source: '/peluches/peluche-orejon', destination: '/peluches-orejones', statusCode: 301 },
      { source: '/cojines/peluche-:slug', destination: '/peluches/peluche-:slug', statusCode: 301 },
      { source: '/cojines/cervical-:slug', destination: '/cervicales/cervical-:slug', statusCode: 301 },
      { source: '/cervicales/peluche-:slug', destination: '/peluches/peluche-:slug', statusCode: 301 },
      { source: '/cervicales/cojin-:slug', destination: '/cojines/cojin-:slug', statusCode: 301 },
      { source: '/cervicales/cervical-feliz-cumple-anos', destination: '/cervicales/cervical-feliz-cumple-aos', statusCode: 301 },
      { source: '/ofertas/peluche-orejon', destination: '/peluches-orejones', statusCode: 301 },
      { source: '/ofertas/peluche-:slug', destination: '/peluches/peluche-:slug', statusCode: 301 },
      { source: '/ofertas/cojin-:slug', destination: '/cojines/cojin-:slug', statusCode: 301 },
      { source: '/ofertas/cervical-:slug', destination: '/cervicales/cervical-:slug', statusCode: 301 },
      {
        source: `/:section(arreglos|arreglos-florales|ramos-florales|desayunos|sorpresas)/:city(${slugs})`,
        destination: '/ciudad/:city',
        statusCode: 301,
      },
      // 14 dic 2026: Search Console marcaba 404 /peluches/milo-gato y duplicados
      // en /peluche/, /cojin/ y /cervical/. Una sola direccion canonica por
      // producto: la de la categoria con el prefijo del producto en el slug.
      {
        source: '/peluches/:slug((?!peluche-)[^/]+)',
        destination: '/peluches/peluche-:slug',
        statusCode: 301,
      },
      {
        source: '/cojines/:slug((?!cojin-)[^/]+)',
        destination: '/cojines/cojin-:slug',
        statusCode: 301,
      },
      {
        source: '/cervicales/:slug((?!cervical-)[^/]+)',
        destination: '/cervicales/cervical-:slug',
        statusCode: 301,
      },
      // 17 dic 2026: estas dos reglas repetian el prefijo cuando la URL vieja ya lo
      // traia (/peluche/peluche-milo-gato iba a /peluches/peluche-peluche-milo-gato,
      // que no existe). Va primero el caso que ya trae prefijo y despues el otro.
      {
        source: '/peluche/:slug(peluche-.*)',
        destination: '/peluches/:slug',
        statusCode: 301,
      },
      {
        source: '/peluche/:slug((?!peluche-)[^/]+)',
        destination: '/peluches/peluche-:slug',
        statusCode: 301,
      },
      {
        source: '/cojin/:slug(cojin-.*)',
        destination: '/cojines/:slug',
        statusCode: 301,
      },
      {
        source: '/cojin/:slug((?!cojin-)[^/]+)',
        destination: '/cojines/cojin-:slug',
        statusCode: 301,
      },
      {
        source: '/cervical/:slug',
        destination: '/cervicales/:slug',
        statusCode: 301,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig

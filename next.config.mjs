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
      {
        source: `/:section(arreglos|arreglos-florales|ramos-florales|desayunos|sorpresas)/:city(${slugs})`,
        destination: '/ciudad/:city',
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

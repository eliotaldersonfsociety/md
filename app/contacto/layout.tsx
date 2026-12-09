import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Contacto y Pedidos por WhatsApp" },
  description: "Escríbenos por WhatsApp y te cotizamos el mismo día. Ventas al detal y al mayor, con envío a Venezuela y Colombia. También atendemos empresas.",
  canonical: "/contacto",
}

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

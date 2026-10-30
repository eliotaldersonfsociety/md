import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Checkout | Fábrica de Peluches",
  description: "Finaliza tu compra en Fábrica de Peluches. Pago seguro y envío a todo Colombia y Venezuela.",
  canonical: "/checkout",
  robots: {
    index: false,
    follow: false,
  },
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

import type { Metadata } from "next"
import { HeroSection } from "@/components/port";
import { ProcessSection } from "@/components/process-section";
import { ProductsComparison } from "@/components/ComparadorProductos";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: { absolute: "Peluches para empresas con tu logo | Colombia y Venezuela" },
  description: "Peluches personalizados con el logo de tu empresa para regalos corporativos, colegios y eventos. Cotización el mismo día y envío a Colombia y Venezuela.",
  canonical: "/empresas",
}

export default function Empresas() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProcessSection />
        <ProductsComparison />
      <Footer />
    </main>
  )
}

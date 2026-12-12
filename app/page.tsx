import type { Metadata } from "next"
import { headers } from "next/headers"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { getProductsWithVariantsFromDB } from "@/db/actions"
import HomeProductsClient from "./home-products-client"
import { CojinesCervicalesSection } from "@/components/cojines-cervicales-section"
import { CorporateSection } from "@/components/corporate-section"
import { WholesaleSection } from "@/components/wholesale-section"
import { ShippingSection } from "@/components/shipping-section"
import { CategoriesSection } from "@/components/categories-section"
import { PathsSection } from "@/components/paths-section"
import { QuoteBand } from "@/components/quote-band"
import { BlogTeaser } from "@/components/blog-teaser"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"

export const metadata: Metadata = {
  title: { absolute: "Peluches Gigantes con Envío a Venezuela" },
  description: "Peluches gigantes, cojines y regalos personalizados con envío a toda Venezuela y Colombia. Al detal y al mayor desde 100 unidades. Cotiza por WhatsApp.",
  canonical: "/",
}

export default async function HomePage() {
  const dbProducts = await getProductsWithVariantsFromDB()
  const headerList = await headers()
  const vercelCountry = headerList.get("x-vercel-ip-country")

  return (
    <main className="min-h-screen bg-background pt-0 pb-16 md:pt-0 lg:pb-0">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <HomeProductsClient initialProducts={dbProducts} vercelCountry={vercelCountry} />
      <PathsSection />
      <CojinesCervicalesSection />
      <CorporateSection />
      <WholesaleSection />
      <ShippingSection />
      <BlogTeaser />
      <FaqSection />
      <ContactSection />
      <QuoteBand />
      <Footer />
    </main>
  )
}

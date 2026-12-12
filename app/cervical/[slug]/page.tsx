import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { findLineLanding, lineMetadata, lineStaticParams, renderLineLanding } from "@/lib/line-route"

interface PageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 3600

export function generateStaticParams() {
  return lineStaticParams("cervicales")
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const item = findLineLanding("cervicales", slug)
  if (!item) return { title: "Producto no encontrado", robots: { index: false, follow: false } }
  return lineMetadata("cervicales", item)
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const item = findLineLanding("cervicales", slug)
  if (!item) notFound()
  return renderLineLanding("cervicales", item)
}

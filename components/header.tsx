"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, Package, Menu, X, MessageCircle } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { WholesaleDrawer } from "@/components/wholesale-drawer"

// Navegación principal: seis enlaces, siempre visibles.
const mainNav = [
  { name: "Peluches", href: "/peluches" },
  { name: "Cojines", href: "/cojines" },
  { name: "Regalos", href: "/regalos-y-arreglos" },
  { name: "Al por mayor", href: "/ventas-al-mayor" },
  { name: "Blog", href: "/blog" },
  { name: "Contacto", href: "/contacto" },
]

// Menú completo para el celular.
const menuGroups = [
  {
    title: "Tienda",
    links: [
      { name: "Peluches gigantes", href: "/peluches-gigantes" },
      { name: "Peluches", href: "/peluches" },
      { name: "Peluches orejones", href: "/peluches-orejones" },
      { name: "Cojines", href: "/cojines" },
      { name: "Cervicales", href: "/cervicales" },
      { name: "Latas", href: "/latas" },
      { name: "Llaveros", href: "/llaveros" },
      { name: "Ropa", href: "/ropa" },
      { name: "Floristería", href: "/floristeria" },
    ],
  },
  {
    title: "Más",
    links: [
      { name: "Regalos y arreglos", href: "/regalos-y-arreglos" },
      { name: "Ventas al mayor", href: "/ventas-al-mayor" },
      { name: "Empresas", href: "/empresas" },
      { name: "Blog", href: "/blog" },
      { name: "Nosotros", href: "/nosotros" },
      { name: "Contacto", href: "/contacto" },
    ],
  },
]

export function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWholesaleOpen, setIsWholesaleOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false)
  const { getCartCount, getWholesaleCount, purchaseMode } = useCart()
  const cartCount = getCartCount()
  const wholesaleCount = getWholesaleCount()

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#ece8e9] bg-white">
        {/* Aviso de envíos: una línea, sin colores de fondo */}
        <div className="hidden border-b border-[#f2eeef] bg-[#faf8f8] sm:block">
          <div className="container mx-auto px-4">
            <p className="py-1.5 text-center text-[11px] tracking-wide text-[#6f6866]">
              Envíos a Colombia y Venezuela · Gratis desde $500.000 · Interrapidísimo, Servientrega y MRW
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden -ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1a1618] hover:bg-[#f5f2f3]"
              aria-label="Abrir menú"
            >
              <Menu className="h-6 w-6" />
            </button>

            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo.webp"
                alt="Fábrica de Peluches Mundo Disney"
                width={40}
                height={40}
                className="h-9 w-9 rounded-full object-cover"
                priority
              />
              <span className="hidden text-[15px] font-semibold tracking-tight text-[#1a1618] sm:block">
                Fábrica de Peluches Mundo Disney
              </span>
            </Link>

            <nav className="ml-6 hidden items-center gap-5 min-[1120px]:gap-6 lg:flex" aria-label="Principal">
              {mainNav.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-[#4a4346] transition-colors hover:text-[#c2185b]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1">
              {purchaseMode === "wholesale" || wholesaleCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setIsWholesaleOpen(true)}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1a1618] hover:bg-[#f5f2f3]"
                  aria-label="Pedido mayorista"
                >
                  <Package className="h-5 w-5" />
                  {wholesaleCount > 0 && (
                    <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c2185b] px-1 text-[10px] font-semibold text-white">
                      {wholesaleCount}
                    </span>
                  )}
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1a1618] hover:bg-[#f5f2f3]"
                aria-label="Carrito de compras"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c2185b] px-1 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href="https://wa.me/573112814787"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 rounded-full bg-[#1a1618] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#c2185b] sm:px-4 sm:py-2 sm:text-[13px]"
              >
                Cotizar
              </a>
            </div>
          </div>
        </div>

        {/* Menú del celular */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setIsMenuOpen(false)} />
            <div className="relative ml-auto flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white">
              <div className="flex items-center justify-between border-b border-[#ece8e9] px-4 py-3">
                <span className="text-sm font-semibold">Menú</span>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#f5f2f3]"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {menuGroups.map((group) => (
                <div key={group.title} className="px-4 py-3">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#8a8380]">
                    {group.title}
                  </p>
                  {group.links.map((link) => (
                    <Link
                      key={link.name + link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block border-b border-[#f4f1f1] py-3 text-[15px] text-[#1a1618]"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              ))}

              <div className="mt-auto space-y-2 border-t border-[#ece8e9] p-4">
                <a
                  href="https://wa.me/573112814787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#1a1618] py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Cotizar por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false)
                    setIsWhatsAppOpen(true)
                  }}
                  className="w-full rounded-xl border border-[#e3dfe0] py-3 text-sm font-medium text-[#1a1618]"
                >
                  Elegir país de WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {isWhatsAppOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsWhatsAppOpen(false)} />
          <div className="relative w-full max-w-md space-y-3 rounded-t-2xl bg-white p-4 sm:rounded-2xl">
            <p className="text-center text-lg font-semibold">Elige tu país</p>
            <a
              href="https://wa.me/573112814787"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#ece8e9] px-4 py-3"
            >
              <span className="text-xl">🇨🇴</span>
              <span className="font-medium">Colombia</span>
              <span className="ml-auto text-sm text-[#8a8380]">+57 311 281 4787</span>
            </a>
            <a
              href="https://wa.me/584221782843"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#ece8e9] px-4 py-3"
            >
              <span className="text-xl">🇻🇪</span>
              <span className="font-medium">Venezuela</span>
              <span className="ml-auto text-sm text-[#8a8380]">+58 422 178 2843</span>
            </a>
            <button
              type="button"
              className="w-full py-2 text-sm text-[#6f6866]"
              onClick={() => setIsWhatsAppOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WholesaleDrawer isOpen={isWholesaleOpen} onClose={() => setIsWholesaleOpen(false)} />
    </>
  )
}

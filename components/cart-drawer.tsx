"use client"

import Image from "next/image"
import Link from "next/link"
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { formatPriceCurrency } from "@/lib/geolocation"
import { useGeolocation } from "@/lib/geolocation"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, getCartTotal, getCartTotalUsd, getCartCount } = useCart()
  const { isColombia } = useGeolocation()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-foreground/50 z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-card p-4">
          <div className="flex items-center gap-2 text-foreground">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Tu carrito</h2>
            <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-white">
              {getCartCount()} {getCartCount() === 1 ? "producto" : "productos"}
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="text-muted-foreground hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Tu carrito esta vacio</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Agrega algunos peluches adorables a tu carrito
              </p>
              <Button 
                onClick={onClose}
                className="rounded-full bg-[#1a1618] text-white hover:bg-[#1a1618]/90"
              >
                Seguir comprando
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-4 p-3 bg-muted/50 rounded-xl border border-border"
                >
                  {/* Product Image */}
                  <div className="relative h-20 w-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      {item.category}
                    </p>
                    <p className="text-sm font-bold text-primary">
                      {formatPriceCurrency(item.price, isColombia, item.priceUsd)}
                    </p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <div className="flex items-center gap-1 bg-card rounded-full border border-border">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border bg-card p-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="text-sm font-medium">{formatPriceCurrency(getCartTotal(), isColombia, getCartTotalUsd())}</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Envio</span>
              <span className="text-sm text-muted-foreground">Se acuerda aparte</span>
            </div>
            <div className="flex items-center justify-between mb-4 pt-2 border-t border-border">
              <span className="text-base font-semibold">Total</span>
              <span className="text-lg font-bold text-primary">{formatPriceCurrency(getCartTotal(), isColombia, getCartTotalUsd())}</span>
            </div>

            {/* Checkout Button */}
            <Link href="/checkout" onClick={onClose}>
              <Button className="h-12 w-full rounded-full bg-[#1a1618] text-base font-semibold text-white hover:bg-[#1a1618]/90">
                Ir a pagar
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full mt-2 text-muted-foreground hover:text-foreground"
              onClick={onClose}
            >
              Seguir Comprando
            </Button>
          </div>
        )}
      </div>
    </>
  )
}

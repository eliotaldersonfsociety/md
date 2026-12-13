"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Package, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { formatAmount, type Currency } from "@/lib/money"
import { ORDER_FLOW, formatOrderCode, normalizeOrderCode, statusDetail, statusLabel, statusStep } from "@/lib/order-status"
import { getOrderByCode } from "@/db/actions"

type FoundOrder = Extract<Awaited<ReturnType<typeof getOrderByCode>>, { found: true }>

function OrderLookup() {
  const searchParams = useSearchParams()
  const [code, setCode] = useState("")
  const [order, setOrder] = useState<FoundOrder | null>(null)
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)

  const lookUp = async (value: string) => {
    const clean = normalizeOrderCode(value)
    if (clean.length !== 10) {
      setOrder(null)
      setSearched(true)
      return
    }
    setLoading(true)
    try {
      const result = await getOrderByCode(clean)
      setOrder(result.found ? result : null)
      setSearched(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fromUrl = searchParams.get("codigo")
    if (fromUrl) {
      setCode(formatOrderCode(fromUrl))
      void lookUp(fromUrl)
    }
    // solo al entrar con un codigo en el enlace
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const step = order ? statusStep(order.status) : -1
  const cancelled = order?.status === "cancelled"

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="container mx-auto px-4 pt-10 pb-6 md:pt-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Pedido</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Consultar mi pedido</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Escribe el codigo que te dimos al comprar y mira en que va. No necesitas cuenta.
        </p>
      </section>

      <section className="container mx-auto max-w-2xl px-4 pb-16">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void lookUp(code)
          }}
          className="rounded-xl border border-border bg-card p-5 md:p-6"
        >
          <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="codigo">
            Codigo del pedido
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="codigo"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="MD-XXXXX-XXXXX"
              autoComplete="off"
              className="h-11 rounded-xl font-mono tracking-wider"
            />
            <Button
              type="submit"
              disabled={loading}
              className="h-11 rounded-full bg-[#1a1618] px-6 text-white hover:bg-[#1a1618]/90"
            >
              <Search className="mr-2 h-4 w-4" />
              {loading ? "Buscando..." : "Consultar"}
            </Button>
          </div>
        </form>

        {searched && !order && (
          <div className="mt-4 rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">
            No encontramos un pedido con ese codigo. Revisa que este completo, o escribenos por WhatsApp.
          </div>
        )}

        {order && (
          <div className="mt-4 rounded-xl border border-border bg-card p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Pedido</p>
                <p className="text-lg font-bold text-foreground">{order.orderNumber}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {statusLabel(order.status)}
              </span>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">{statusDetail(order.status)}</p>

            {!cancelled && (
              <div className="mt-5">
                <div className="flex items-center">
                  {ORDER_FLOW.map((status, index) => {
                    const done = index <= step
                    return (
                      <div key={status} className="flex flex-1 items-center last:flex-none">
                        <div className="flex flex-col items-center gap-1">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold ${
                              done
                                ? "border-primary bg-primary text-white"
                                : "border-border bg-card text-muted-foreground"
                            }`}
                          >
                            {done ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                          </div>
                          <span
                            className={`w-16 text-center text-[10px] leading-tight ${
                              done ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {statusLabel(status)}
                          </span>
                        </div>
                        {index < ORDER_FLOW.length - 1 && (
                          <div className={`mb-4 h-0.5 flex-1 ${index < step ? "bg-primary" : "bg-border"}`} />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="mt-5 border-t border-border pt-4">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Package className="h-4 w-4 text-primary" />
                Lo que pediste
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {order.items.map((item, index) => (
                  <li key={`${item.name}-${index}`} className="flex justify-between gap-3">
                    <span>
                      {item.quantity} x {item.name}
                      {item.variantLabel ? ` (${item.variantLabel})` : ""}
                    </span>
                    <span className="whitespace-nowrap font-medium text-foreground">
                      {formatAmount(item.price * item.quantity, order.currency as Currency)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-bold text-primary">
                  {formatAmount(order.total, order.currency as Currency)}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                El envio se acuerda aparte por WhatsApp segun tu ciudad.
              </p>
            </div>

            {(order.address || order.city) && (
              <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4 text-sm">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Entrega</p>
                {order.firstName && <p className="font-medium text-foreground">{order.firstName}</p>}
                {order.address && <p className="text-muted-foreground">{order.address}</p>}
                {order.city && <p className="text-muted-foreground">{order.city}</p>}
              </div>
            )}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-muted-foreground">
          ¿Necesitas hablar con nosotros?{" "}
          <Link href="/contacto" className="text-primary underline">
            Escribenos
          </Link>
          .
        </p>
      </section>

      <Footer />
    </div>
  )
}

export default function OrderStatusPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <OrderLookup />
    </Suspense>
  )
}

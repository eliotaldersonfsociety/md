"use client"

import { Suspense, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Copy, Minus, Package, Plus, Shield, Trash2, Truck, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/cart-context"
import { useCurrency } from "@/lib/geolocation"
import { formatAmount, usdOf } from "@/lib/money"
import { formatOrderCode } from "@/lib/order-status"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { createOrderAction, uploadScreenshotAction } from "@/db/actions"

type PaymentMethod = "nequi" | "usdt"

// Numero Nequi confirmado por el dueno (12 dic 2026).
const NEQUI_NUMBER = "321 941 2929"
// Direccion USDT confirmada por el dueno (13 dic 2026). Red BEP20.
const USDT_ADDRESS = "0x822afdd81f346a44de80b9a7f13a2432fdd55061"
const USDT_NETWORK = "BNB Smart Chain (BEP20)"

// Un metodo solo se pinta si tiene destino verificado.
const PAYMENT_DESTINATIONS: Record<PaymentMethod, {
  label: string
  instruction: string
  address?: string
  network?: string
  warning?: string
  minimum?: string
}> = {
  nequi: {
    label: "Nequi",
    instruction: `Transfiere a Nequi: ${NEQUI_NUMBER}`,
  },
  usdt: {
    label: "USDT (BEP20)",
    instruction: "Transfiere USDT a esta direccion:",
    address: USDT_ADDRESS,
    network: `Red: ${USDT_NETWORK}`,
    warning: "Envia solo USDT por la red BNB Smart Chain (BEP20). Si envias USDT por otra red, o envias otra moneda, el dinero se pierde y no se puede recuperar.",
    minimum: "Minimo: 0.01 USDT",
  },
}

const METHODS: PaymentMethod[] = ["nequi", "usdt"]

function CheckoutContent() {
  const searchParams = useSearchParams()
  const isWholesaleMode = searchParams.get("mode") === "wholesale"
  const { currency } = useCurrency()

  const {
    items,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartTotalUsd,
    clearCart,
    wholesaleItems,
    removeFromWholesale,
    updateWholesaleQuantity,
    getWholesaleTotal,
    getWholesaleTotalUsd,
    clearWholesale,
  } = useCart()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [trackingCode, setTrackingCode] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("nequi")
  const [copied, setCopied] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentReference: "",
    paymentScreenshot: "",
  })

  const displayItems = isWholesaleMode ? wholesaleItems : items
  const displayTotal = isWholesaleMode ? getWholesaleTotal() : getCartTotal()
  const displayTotalUsd = isWholesaleMode ? getWholesaleTotalUsd() : getCartTotalUsd()
  const displayClear = isWholesaleMode ? clearWholesale : clearCart

  // El total es solo el producto. El envio se acuerda aparte y no se cobra aqui.
  // El metodo de pago manda la moneda: Nequi se paga en pesos y USDT en dolares,
  // con el dolar fijo de cada talla (no se convierte con el peso del dia).
  const paysInUsdt = paymentMethod === "usdt"
  const amountCurrency: "COP" | "USD" = paysInUsdt ? "USD" : currency
  const subtotal = amountCurrency === "USD" ? displayTotalUsd : displayTotal
  const total = subtotal

  const money = (amount: number) =>
    paysInUsdt
      ? `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount)} USDT`
      : formatAmount(amount, currency)

  // Precio unitario de una linea del pedido, en la moneda con la que se paga.
  const unitPrice = (item: any) => {
    const cop = isWholesaleMode ? item.wholesalePrice : item.price
    const usd = isWholesaleMode ? item.wholesalePriceUsd : item.priceUsd
    return amountCurrency === "USD" ? usdOf(cop, usd) : cop
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const extractVariantLabel = (name: string): string => {
    const match = name.match(/ - (.+)$/)
    return match ? match[1] : ""
  }

  // El nombre del carrito ya trae el tamaño ("Peluche Milo Gato - #2 - 40cm").
  // Se guarda sin el tamaño y el tamaño va aparte, para no mostrarlo dos veces.
  const nameWithoutVariant = (name: string, variantLabel: string): string => {
    const suffix = variantLabel ? ` - ${variantLabel}` : ""
    return suffix && name.endsWith(suffix) ? name.slice(0, -suffix.length) : name
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    const orderData = {
      mode: (isWholesaleMode ? "wholesale" : "retail") as "retail" | "wholesale",
      email: formData.email.trim(),
      phone: formData.phone,
      firstName: formData.fullName,
      address: formData.address,
      city: formData.city,
      paymentMethod,
      paymentReference: formData.paymentReference,
      paymentScreenshot: formData.paymentScreenshot,
      subtotal,
      shippingCost: 0,
      total,
      currency: paysInUsdt ? ("USDT" as any) : currency,
      notes: "",
      items: displayItems.map((item) => {
        const variantLabel = (item as any).variantLabel || extractVariantLabel(item.name)
        return {
          productId: Number((item as any).productId ?? item.id),
          productName: nameWithoutVariant(item.name, variantLabel),
          variantLabel,
          productPrice: unitPrice(item),
          quantity: item.quantity,
        }
      }),
    }

    try {
      const result = await createOrderAction(orderData)
      setOrderNumber(result.orderNumber)
      setTrackingCode(result.trackingCode)
      setOrderComplete(true)
      displayClear()
    } catch (error) {
      console.error("Error:", error)
      const message = error instanceof Error ? error.message : ""
      setSubmitError(
        message && !/NEXT_|Server Components|digest/i.test(message)
          ? message
          : "No pudimos registrar el pedido. Revisa tu conexion e intentalo otra vez."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const copyAddress = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const whatsAppLink = `https://wa.me/573112814787?text=${encodeURIComponent(
    `Hola, acabo de hacer el pedido${orderNumber ? ` ${orderNumber}` : ""} en la web y quiero acordar el envio.`,
  )}`

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-14 md:py-20">
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {isWholesaleMode ? "Cotizacion solicitada" : "Pedido recibido"}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {isWholesaleMode
                ? "Recibimos tu solicitud. Te escribimos por WhatsApp para confirmar disponibilidad y precio final."
                : "Recibimos tu pedido. Te escribimos por WhatsApp para confirmar el pago y coordinar la entrega."}
            </p>

            <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {isWholesaleMode ? "Numero de cotizacion" : "Numero de pedido"}
              </p>
              <p className="mt-1 text-lg font-bold text-foreground">{orderNumber}</p>
            </div>

            {trackingCode && (
              <div className="mt-4 rounded-xl border border-border bg-card p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Codigo para consultar tu pedido</p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-[0.18em] text-foreground">
                  {formatOrderCode(trackingCode)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Guardalo. Con este codigo ves el estado en la pagina de consulta, sin crear cuenta.
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full"
                    onClick={() => copyAddress(formatOrderCode(trackingCode))}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    {copied ? "Copiado" : "Copiar codigo"}
                  </Button>
                  <Link href={`/pedido?codigo=${trackingCode}`} className="block">
                    <Button type="button" variant="outline" className="w-full rounded-full">
                      Consultar mi pedido
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-xl border border-primary/25 bg-primary/5 p-4">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">El envio se acuerda aparte</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Este pedido no incluye envio. Te escribimos por WhatsApp para acordar la transportadora y el valor
                    segun tu ciudad.
                  </p>
                </div>
              </div>
            </div>

            <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="mt-6 block">
              <Button className="w-full rounded-full bg-[#1a1618] text-white hover:bg-[#1a1618]/90">
                Coordinar el envio por WhatsApp
              </Button>
            </a>
            <Link href="/" className="mt-3 block">
              <Button variant="outline" className="w-full rounded-full">
                Volver a la tienda
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (displayItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto max-w-xl px-4 py-14 md:py-20">
          <div className="rounded-xl border border-border bg-card p-6 text-center md:p-8">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
              {isWholesaleMode ? (
                <Package className="h-7 w-7 text-muted-foreground" />
              ) : (
                <Truck className="h-7 w-7 text-muted-foreground" />
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {isWholesaleMode ? "Tu lista de mayoreo esta vacia" : "Tu carrito esta vacio"}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {isWholesaleMode
                ? 'Selecciona "Al Mayor" en los productos y agrega lo que necesites.'
                : "Agrega un peluche y vuelve a esta pagina."}
            </p>
            <Link href="/tienda" className="mt-6 block">
              <Button className="w-full rounded-full bg-[#1a1618] text-white hover:bg-[#1a1618]/90">
                Ver productos
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const destination = PAYMENT_DESTINATIONS[paymentMethod]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="container mx-auto px-4 pt-10 pb-6 md:pt-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {isWholesaleMode ? "Cotizacion" : "Pedido"}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {isWholesaleMode ? "Solicitar cotizacion al por mayor" : "Finalizar pedido"}
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Pago por Nequi o USDT. Confirmamos por WhatsApp y ahi mismo acordamos el envio.
        </p>
      </section>

      <section className="container mx-auto grid grid-cols-1 gap-6 px-4 pb-16 md:gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <form onSubmit={handleSubmit} className="order-2 lg:order-1">
          <div className="rounded-xl border border-border bg-card p-5 md:p-6">
            <h2 className="text-lg font-bold text-foreground md:text-xl">Tus datos</h2>
            <p className="mt-1 text-sm text-muted-foreground">Lo necesario para contactarte y despachar.</p>

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="fullName">
                  Nombre y apellido
                </label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Como quieres que te llamemos"
                  autoComplete="name"
                  required
                  className="h-11 rounded-xl"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="email">
                  Correo electronico
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Para enviarte el codigo del pedido"
                  autoComplete="email"
                  required
                  className="h-11 rounded-xl"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Solo lo usamos para tu pedido. No lo compartimos ni lo mostramos en la consulta publica.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="phone">
                  Telefono o WhatsApp
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Numero con el que te escribimos"
                  autoComplete="tel"
                  required
                  className="h-11 rounded-xl"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="address">
                  Direccion de entrega
                </label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Calle, numero y punto de referencia"
                  autoComplete="street-address"
                  required
                  className="h-11 rounded-xl"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="city">
                  Ciudad
                </label>
                <Input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Ciudad y pais"
                  autoComplete="address-level2"
                  required
                  className="h-11 rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-border bg-card p-5 md:mt-6 md:p-6">
            <h2 className="text-lg font-bold text-foreground md:text-xl">Como pagar</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Transfiere el total y dejamos el pedido en confirmacion.
            </p>

            <div className="mt-4 flex gap-2">
              {METHODS.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    paymentMethod === method
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/20"
                  }`}
                >
                  {PAYMENT_DESTINATIONS[method].label}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
              <p className="text-sm font-medium text-foreground">{destination.instruction}</p>
              {destination.address && (
                <div className="mt-2 flex items-start gap-2">
                  <code className="min-w-0 flex-1 break-all text-xs text-foreground">{destination.address}</code>
                  <button
                    type="button"
                    onClick={() => copyAddress(destination.address!)}
                    className="shrink-0 rounded-lg border border-border bg-card p-1.5 text-muted-foreground hover:text-foreground"
                    aria-label="Copiar direccion"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {copied && <p className="mt-1 text-xs text-primary">Copiado</p>}
              {destination.network && <p className="mt-2 text-xs text-muted-foreground">{destination.network}</p>}
              {destination.minimum && <p className="text-xs text-muted-foreground">{destination.minimum}</p>}
              {destination.warning && (
                <p className="mt-2 rounded-lg border border-destructive/20 bg-destructive/5 p-2 text-xs text-destructive">
                  {destination.warning}
                </p>
              )}
              <p className="mt-3 text-sm font-semibold text-foreground">Total a transferir: {money(total)}</p>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="paymentReference">
                  Numero de comprobante o ultimos digitos de la operacion{" "}
                  <span className="text-primary">*</span>
                </label>
                <Input
                  id="paymentReference"
                  name="paymentReference"
                  required
                  value={formData.paymentReference}
                  onChange={handleInputChange}
                  placeholder="Ej: 004821 o 4821"
                  className="h-11 rounded-xl"
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Es el numero que te da Nequi o tu wallet al transferir. Con ese numero encontramos tu pago.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Captura del pago <span className="font-normal text-muted-foreground">(opcional)</span>
                </label>
                <div className="flex flex-col gap-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border p-3 transition-colors hover:border-foreground/30">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {selectedImage ? "Cambiar imagen" : "Subir captura"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const form = new FormData()
                        form.append("file", file)
                        const result = await uploadScreenshotAction(form)
                        setSelectedImage(result.url)
                        setFormData((prev) => ({ ...prev, paymentScreenshot: result.url }))
                      }}
                      className="hidden"
                    />
                  </label>
                  {selectedImage && (
                    <div className="relative overflow-hidden rounded-xl border border-border">
                      <img src={selectedImage} alt="Captura del pago" className="h-28 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedImage(null)
                          setFormData((prev) => ({ ...prev, paymentScreenshot: "" }))
                        }}
                        className="absolute right-2 top-2 rounded-full bg-destructive p-1 text-white"
                        aria-label="Quitar captura"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {submitError && (
            <div className="mt-4 rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {submitError}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting || !formData.paymentReference.trim()}
            className="mt-4 h-12 w-full rounded-full bg-[#1a1618] text-white hover:bg-[#1a1618]/90 disabled:opacity-50 md:mt-6"
          >
            {isSubmitting
              ? "Enviando..."
              : isWholesaleMode
                ? "Enviar solicitud"
                : `Confirmar pedido por ${money(total)}`}
          </Button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5" />
            Te confirmamos el pedido por WhatsApp.
          </p>
        </form>

        <div className="order-1 lg:order-2">
          <div className="rounded-xl border border-border bg-card p-5 md:sticky md:top-24 md:p-6">
            <h2 className="text-lg font-bold text-foreground md:text-xl">Tu pedido</h2>

            <div className="mt-4 flex flex-col gap-4">
              {displayItems.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium text-foreground">{item.name}</h3>
                    <p className="text-sm font-bold text-primary">{money(unitPrice(item) * item.quantity)}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          isWholesaleMode
                            ? updateWholesaleQuantity(item.id, item.quantity - 6)
                            : updateQuantity(item.id, item.quantity - 1)
                        }
                        className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground"
                        aria-label="Quitar uno"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs text-muted-foreground">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          isWholesaleMode
                            ? updateWholesaleQuantity(item.id, item.quantity + 6)
                            : updateQuantity(item.id, item.quantity + 1)
                        }
                        className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground"
                        aria-label="Agregar uno"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => (isWholesaleMode ? removeFromWholesale(item.id) : removeFromCart(item.id))}
                        className="ml-auto rounded-md p-1 text-muted-foreground hover:text-destructive"
                        aria-label="Quitar del pedido"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">{money(subtotal)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Envio</span>
                <span className="text-muted-foreground">Se acuerda aparte</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <span className="text-base font-bold text-foreground md:text-lg">
                  {isWholesaleMode ? "Total estimado" : "Total"}
                </span>
                <span className="text-lg font-bold text-primary md:text-xl">{money(total)}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                El envio no esta incluido en este total. Lo acordamos contigo por WhatsApp segun tu ciudad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CheckoutContent />
    </Suspense>
  )
}

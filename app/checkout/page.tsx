"use client"

import { Suspense } from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Truck, Shield, Minus, Plus, Trash2, CheckCircle2, Package, Building2, FileText, Wallet, Banknote, Smartphone, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/cart-context"
import { formatPriceCurrency } from "@/lib/geolocation"
import { useGeolocation } from "@/lib/geolocation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { createOrderAction, uploadScreenshotAction } from "@/db/actions"

type PaymentMethod = "daviplata" | "paypal" | "nequi" | "bancolombia" | "binance" | "zelle" | "usdt"

// Numero Nequi confirmado por el dueno (12 dic 2026).
const NEQUI_NUMBER = "321 941 2929"
// Direccion USDT confirmada por el dueno (13 dic 2026). Red BEP20.
const USDT_ADDRESS = "0x822afdd81f346a44de80b9a7f13a2432fdd55061"
const USDT_NETWORK = "BNB Smart Chain (BEP20)"

const METHOD_META: Record<PaymentMethod, { label: string; Icon: typeof Wallet; border: string; tint: string; text: string }> = {
  daviplata: { label: "Daviplata", Icon: Smartphone, border: "border-[#ff0000]", tint: "bg-[#ff0000]/5", text: "text-[#ff0000]" },
  paypal: { label: "PayPal", Icon: Wallet, border: "border-[#0070ba]", tint: "bg-[#0070ba]/5", text: "text-[#0070ba]" },
  nequi: { label: "Nequi", Icon: Banknote, border: "border-[#00c4cc]", tint: "bg-[#00c4cc]/5", text: "text-[#00c4cc]" },
  bancolombia: { label: "Bancolombia", Icon: Building2, border: "border-[#003366]", tint: "bg-[#003366]/5", text: "text-[#003366]" },
  binance: { label: "Binance", Icon: Wallet, border: "border-[#f3ba2d]", tint: "bg-[#f3ba2d]/5", text: "text-[#f3ba2d]" },
  zelle: { label: "Zelle", Icon: FileText, border: "border-[#001871]", tint: "bg-[#001871]/5", text: "text-[#001871]" },
  usdt: { label: "USDT (BEP20)", Icon: Wallet, border: "border-[#26a17b]", tint: "bg-[#26a17b]/5", text: "text-[#26a17b]" },
}

// Un metodo solo se pinta si tiene destino verificado.
// Los destinos de ejemplo que habia antes ya no existen en este archivo.
type PaymentDestination = {
  instruction: string
  address?: string
  network?: string
  warning?: string
  minimum?: string
  reassurance?: string
}

const PAYMENT_DESTINATIONS: Partial<Record<PaymentMethod, PaymentDestination>> = {
  nequi: {
    instruction: `Transfiere a Nequi: ${NEQUI_NUMBER}`,
    reassurance: "En Nequi veras el nombre del destinatario antes de confirmar el pago.",
  },
  usdt: {
    instruction: "Transfiere USDT a esta direccion:",
    address: USDT_ADDRESS,
    network: `Red: ${USDT_NETWORK}`,
    warning: "Envia solo USDT por la red BNB Smart Chain (BEP20). Si envias USDT por otra red, o envias otra moneda, el dinero se pierde y no se puede recuperar.",
    minimum: "Minimo: 0.01 USDT",
  },
}

const AVAILABLE_METHODS = Object.keys(PAYMENT_DESTINATIONS) as PaymentMethod[]

function CheckoutContent() {
  const searchParams = useSearchParams()
  const isWholesaleMode = searchParams.get('mode') === 'wholesale'
  const { isColombia } = useGeolocation()
  
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal, 
    clearCart,
    wholesaleItems,
    removeFromWholesale,
    updateWholesaleQuantity,
    getWholesaleTotal,
    getTotalUnits,
    clearWholesale
  } = useCart()
  
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(AVAILABLE_METHODS[0])
  const [copied, setCopied] = useState(false)
  
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    businessName: "",
    nit: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    department: "",
    postalCode: "",
    notes: "",
    paymentReference: "",
    paymentScreenshot: ""
  })
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const displayItems = isWholesaleMode ? wholesaleItems : items
  const displayTotal = isWholesaleMode ? getWholesaleTotal() : getCartTotal()
  const displayClear = isWholesaleMode ? clearWholesale : clearCart
  
  const shippingCost = isWholesaleMode ? 0 : (displayTotal >= 150000 ? 0 : 12000)
  const total = displayTotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const extractVariantLabel = (name: string): string => {
    const match = name.match(/ - (.+)$/)
    return match ? match[1] : ""
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const orderData = {
      mode: (isWholesaleMode ? "wholesale" : "retail") as "retail" | "wholesale",
      email: formData.email,
      phone: formData.phone,
      businessName: formData.businessName,
      nit: formData.nit,
      firstName: formData.firstName,
      lastName: formData.lastName,
      address: formData.address,
      apartment: formData.apartment,
      city: formData.city,
      department: formData.department,
      postalCode: formData.postalCode,
      paymentMethod,
      paymentReference: formData.paymentReference,
      paymentScreenshot: formData.paymentScreenshot,
      subtotal: displayTotal,
      shippingCost,
      total,
      notes: formData.notes,
      items: displayItems.map((item) => {
        const variantLabel = (item as any).variantLabel || extractVariantLabel(item.name)
        return {
          productId: item.id,
          productName: item.name,
          variantLabel,
          productPrice: isWholesaleMode ? item.wholesalePrice : item.price,
          quantity: item.quantity
        }
      })
    }

    try {
      const result = await createOrderAction(orderData)
      setOrderNumber(result.orderNumber)
      setOrderComplete(true)
      displayClear()
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl p-6 md:p-8 max-w-md w-full text-center shadow-xl border border-border">
          {/* CAMBIO: p-6 en móvil, max-w-md w-full para controlar ancho */}
          <div className={`w-16 h-16 md:w-20 md:h-20 ${isWholesaleMode ? 'bg-green-100' : 'bg-green-100'} rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6`}>
            <CheckCircle2 className={`w-8 h-8 md:w-10 md:h-10 ${isWholesaleMode ? 'text-green-600' : 'text-green-600'}`} />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground mb-2">
            {isWholesaleMode ? 'Cotizacion Solicitada' : 'Pedido Confirmado'}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
            {isWholesaleMode 
              ? 'Hemos recibido tu solicitud de cotizacion. Un asesor se comunicara contigo en las proximas 24 horas para confirmar tu pedido mayorista.'
              : 'Gracias por tu compra. Te enviaremos un correo con los detalles de tu pedido y el numero de seguimiento.'
            }
          </p>
          <div className={`${isWholesaleMode ? 'bg-green-50 border-green-200' : 'bg-muted/50'} rounded-xl p-3 md:p-4 mb-4 md:mb-6 border`}>
            <p className="text-xs md:text-sm text-muted-foreground mb-1">
              {isWholesaleMode ? 'Numero de cotizacion' : 'Numero de orden'}
            </p>
            <p className={`text-base md:text-lg font-bold ${isWholesaleMode ? 'text-green-600' : 'text-[#5c2d91]'}`}>
              #{orderNumber || `${isWholesaleMode ? 'COT' : 'PEL'}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`}
            </p>
          </div>
          <Link href="/">
            <Button className={`w-full ${isWholesaleMode ? 'bg-green-600 hover:bg-green-700' : 'bg-[#5c2d91] hover:bg-[#5c2d91]/90'} text-white rounded-full`}>
              Volver a la Tienda
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (displayItems.length === 0) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl p-6 md:p-8 max-w-md w-full text-center shadow-xl border border-border">
          {/* CAMBIO: p-6 en móvil, max-w-md w-full */}
          <div className="w-16 h-16 md:w-20 md:h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
            {isWholesaleMode ? <Package className="w-8 h-8 md:w-10 md:h-10 text-muted-foreground" /> : <Truck className="w-8 h-8 md:w-10 md:h-10 text-muted-foreground" />}
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground mb-2">
            {isWholesaleMode ? 'Tu lista de mayoreo esta vacia' : 'Tu carrito esta vacio'}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
            {isWholesaleMode 
              ? 'Selecciona "Al Mayor" en productos y agrega items a tu lista de pedido mayorista.'
              : 'Agrega algunos peluches adorables antes de continuar con el pago.'
            }
          </p>
          <Link href="/#productos">
            <Button className={`w-full ${isWholesaleMode ? 'bg-green-600 hover:bg-green-700' : 'bg-[#5c2d91] hover:bg-[#5c2d91]/90'} text-white rounded-full`}>
              Ver Productos
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      
      <div className="container mx-auto px-3 sm:px-4 py-6 md:py-8">
        {/* CAMBIO: px-3 en móvil pequeño, py-6 reducido */}

        {/* Wholesale Banner */}
        {isWholesaleMode && (
          <div className="bg-green-50 border border-green-200 rounded-xl md:rounded-2xl p-3 md:p-4 mb-4 md:mb-8 flex items-center gap-3 md:gap-4">
            {/* CAMBIO: padding y gap reducidos en móvil */}
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Package className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
            </div>
            <div className="min-w-0">
              {/* CAMBIO: min-w-0 para evitar desbordamiento */}
              <h3 className="font-semibold text-green-800 text-sm md:text-base">Solicitud de Cotizacion Mayorista</h3>
              <p className="text-xs md:text-sm text-green-700">
                Completa tus datos y un asesor confirmara disponibilidad y precio final en 24 horas.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          {/* CAMBIO: gap-4 en móvil, grid-cols-1 explícito */}

          {/* Left Column - Form */}
          <div className="order-2 lg:order-1 min-w-0">
            {/* CAMBIO: min-w-0 añadido */}
            <form onSubmit={handleSubmit}>
              {/* Progress Steps */}
              <div className="flex items-center gap-2 mb-4 md:mb-8 overflow-x-auto pb-2">
                {/* CAMBIO: overflow-x-auto para steps, pb-2 para scroll, mb-4 */}
                {(isWholesaleMode ? [1, 2] : [1, 2, 3]).map((s, idx, arr) => (
                  <div key={s} className="flex items-center flex-shrink-0">
                    {/* CAMBIO: flex-shrink-0 para que no se compriman */}
                    <div 
                      className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-medium transition-colors ${
                        step >= s 
                          ? isWholesaleMode ? 'bg-green-600 text-white' : 'bg-[#5c2d91] text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {s}
                    </div>
                    {idx < arr.length - 1 && (
                      <div className={`w-10 md:w-16 h-1 mx-1 md:mx-2 rounded ${step > s ? (isWholesaleMode ? 'bg-green-600' : 'bg-[#5c2d91]') : 'bg-muted'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Steps content... (igual que antes, solo ajustes de padding) */}
              {step === 1 && (
                <div className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border border-border">
                  {/* CAMBIO: rounded-xl y p-4 en móvil */}
                  <h2 className="text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6">
                    {isWholesaleMode ? 'Informacion del Negocio' : 'Informacion de Contacto'}
                  </h2>
                  <div className="flex flex-col gap-3 md:gap-4">
                    {isWholesaleMode && (
                      <>
                        <div>
                          <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                            Nombre del Negocio / Empresa
                          </label>
                          <Input
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            placeholder="Mi Tienda de Peluches"
                            required
                            className="rounded-xl h-9 md:h-10 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                            NIT / Cedula (opcional)
                          </label>
                          <Input
                            name="nit"
                            value={formData.nit}
                            onChange={handleInputChange}
                            placeholder="900.123.456-7"
                            className="rounded-xl h-9 md:h-10 text-sm"
                          />
                        </div>
                      </>
                    )}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                        Correo electronico
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="tu@email.com"
                        required
                        className="rounded-xl h-9 md:h-10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                        Telefono / WhatsApp
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+57 3XX XXX XXXX"
                        required
                        className="rounded-xl h-9 md:h-10 text-sm"
                      />
                    </div>
                  </div>
                  <Button 
                    type="button"
                    onClick={() => setStep(2)}
                    className={`w-full mt-4 md:mt-6 ${isWholesaleMode ? 'bg-green-600 hover:bg-green-700' : 'bg-[#00bcd4] hover:bg-[#00acc1]'} text-white rounded-full h-10 md:h-11 text-sm md:text-base`}
                  >
                    {isWholesaleMode ? 'Continuar' : 'Continuar al Envio'}
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border border-border">
                  <h2 className="text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6">
                    {isWholesaleMode ? 'Direccion de Entrega y Notas' : 'Direccion de Envio'}
                  </h2>
                  <div className="grid gap-3 md:gap-4">
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Nombre</label>
                        <Input
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Juan"
                          required
                          className="rounded-xl h-9 md:h-10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Apellido</label>
                        <Input
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Perez"
                          required
                          className="rounded-xl h-9 md:h-10 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Direccion</label>
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Calle 123 #45-67"
                        required
                        className="rounded-xl h-9 md:h-10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Apartamento, oficina, etc. (opcional)</label>
                      <Input
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleInputChange}
                        placeholder="Apto 101 / Local 5"
                        className="rounded-xl h-9 md:h-10 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Ciudad</label>
                        <Input
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Bogota"
                          required
                          className="rounded-xl h-9 md:h-10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">Departamento</label>
                        <Input
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                          placeholder="Cundinamarca"
                          required
                          className="rounded-xl h-9 md:h-10 text-sm"
                        />
                      </div>
                    </div>
                    
                    {isWholesaleMode && (
                      <div>
                        <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                          Notas adicionales (opcional)
                        </label>
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="Informacion adicional sobre tu pedido, preferencias de empaque, frecuencia de compra, etc."
                          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm min-h-[80px] md:min-h-[100px] focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 md:gap-3 mt-4 md:mt-6">
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1 rounded-full h-10 md:h-11 text-sm"
                    >
                      Atras
                    </Button>
                    {isWholesaleMode ? (
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-full h-10 md:h-11 text-sm"
                      >
                        {isSubmitting ? "Enviando..." : "Solicitar Cotizacion"}
                      </Button>
                    ) : (
                      <Button 
                        type="button"
                        onClick={() => setStep(3)}
                        className="flex-1 bg-[#00bcd4] hover:bg-[#00acc1] text-white rounded-full h-10 md:h-11 text-sm"
                      >
                        Continuar al Pago
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && !isWholesaleMode && (
                <div className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border border-border">
                  <h2 className="text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6">Metodo de Pago</h2>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3 mb-4 md:mb-6">
                    {AVAILABLE_METHODS.map((key) => {
                      const meta = METHOD_META[key]
                      const Icon = meta.Icon
                      const selected = paymentMethod === key
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPaymentMethod(key)}
                          className={`p-2 md:p-3 rounded-xl border-2 transition-all ${
                            selected ? `${meta.border} ${meta.tint}` : 'border-border bg-card hover:border-muted-foreground/50'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 md:gap-2">
                            <Icon className={`h-4 w-4 md:h-5 md:w-5 ${selected ? meta.text : 'text-muted-foreground'}`} />
                            <span className={`text-xs md:text-sm font-medium ${selected ? meta.text : 'text-muted-foreground'}`}>{meta.label}</span>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div className="grid gap-3 md:gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                        Referencia de pago (# de transaccion)
                      </label>
                      <Input
                        name="paymentReference"
                        value={formData.paymentReference}
                        onChange={handleInputChange}
                        placeholder="Ingresa el numero de referencia"
                        required
                        className="rounded-xl h-9 md:h-10 text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                        Captura de pantalla del pago
                      </label>
                      <div className="flex flex-col gap-2">
                        <label className="flex items-center gap-2 p-2 md:p-3 rounded-xl border-2 border-dashed border-border cursor-pointer hover:border-muted-foreground/50 transition-colors">
                          <Upload className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                          <span className="text-xs md:text-sm text-muted-foreground">
                            {selectedImage ? "Cambiar imagen" : "Subir captura de pantalla"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                const form = new FormData()
                                form.append("file", file)
                                const result = await uploadScreenshotAction(form)
                                setSelectedImage(result.url)
                                setFormData(prev => ({ ...prev, paymentScreenshot: result.url }))
                              }
                            }}
                            className="hidden"
                          />
                        </label>
                        {selectedImage && (
                          <div className="relative rounded-xl overflow-hidden border border-border">
                            <img 
                              src={selectedImage} 
                              alt="Captura" 
                              className="w-full h-24 md:h-32 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedImage(null)
                                setFormData(prev => ({ ...prev, paymentScreenshot: "" }))
                              }}
                              className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className={`p-3 md:p-4 rounded-xl text-xs md:text-sm ${
                        paymentMethod === "paypal" ? 'bg-[#0070ba]/10 border border-[#0070ba]/20' :
                        paymentMethod === "nequi" ? 'bg-[#00c4cc]/10 border border-[#00c4cc]/20' :
                        paymentMethod === "bancolombia" ? 'bg-[#003366]/10 border border-[#003366]/20' :
                        paymentMethod === "binance" ? 'bg-[#f3ba2d]/10 border border-[#f3ba2d]/20' :
                        paymentMethod === "daviplata" ? 'bg-[#ff0000]/10 border border-[#ff0000]/20' :
                        'bg-[#001871]/10 border border-[#001871]/20'
                      }`}>
                      <div className="space-y-2">
                        <p className="text-xs text-muted-foreground">
                          {PAYMENT_DESTINATIONS[paymentMethod]?.instruction}
                        </p>
                        {PAYMENT_DESTINATIONS[paymentMethod]?.address && (
                          <div className="flex items-start gap-2">
                            <code className="break-all font-mono text-[11px] md:text-xs">
                              {PAYMENT_DESTINATIONS[paymentMethod]?.address}
                            </code>
                            <button
                              type="button"
                              onClick={async () => {
                                const address = PAYMENT_DESTINATIONS[paymentMethod]?.address
                                if (!address) return
                                try {
                                  await navigator.clipboard.writeText(address)
                                  setCopied(true)
                                  setTimeout(() => setCopied(false), 2000)
                                } catch {
                                  setCopied(false)
                                }
                              }}
                              className="shrink-0 rounded-lg border border-border px-2 py-1 text-[11px] md:text-xs font-medium hover:bg-muted"
                            >
                              {copied ? "Copiado" : "Copiar"}
                            </button>
                          </div>
                        )}
                        {PAYMENT_DESTINATIONS[paymentMethod]?.network && (
                          <p className="text-xs font-semibold text-foreground">
                            {PAYMENT_DESTINATIONS[paymentMethod]?.network}
                          </p>
                        )}
                        {PAYMENT_DESTINATIONS[paymentMethod]?.warning && (
                          <p className="text-xs font-medium text-destructive">
                            {PAYMENT_DESTINATIONS[paymentMethod]?.warning}
                          </p>
                        )}
                        {PAYMENT_DESTINATIONS[paymentMethod]?.minimum && (
                          <p className="text-xs text-muted-foreground">
                            {PAYMENT_DESTINATIONS[paymentMethod]?.minimum}
                          </p>
                        )}
                        {PAYMENT_DESTINATIONS[paymentMethod]?.reassurance && (
                          <p className="text-xs text-muted-foreground">
                            {PAYMENT_DESTINATIONS[paymentMethod]?.reassurance}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-3 mt-4 md:mt-6">
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1 rounded-full h-10 md:h-11 text-sm"
                    >
                      Atras
                    </Button>
                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex-1 rounded-full h-10 md:h-11 text-sm ${
                        paymentMethod === "daviplata" ? 'bg-[#ff0000] hover:bg-[#ff0000]/90' :
                        paymentMethod === "paypal" ? 'bg-[#0070ba] hover:bg-[#0070ba]/90' :
                        paymentMethod === "nequi" ? 'bg-[#00c4cc] hover:bg-[#00c4cc]/90' :
                        paymentMethod === "bancolombia" ? 'bg-[#003366] hover:bg-[#003366]/90' :
                        paymentMethod === "binance" ? 'bg-[#f3ba2d] hover:bg-[#f3ba2d]/90' :
                        'bg-[#001871] hover:bg-[#001871]/90'
                      } text-white`}
                    >
                      {isSubmitting ? "Procesando..." :
                        `Confirmar pago ${METHOD_META[paymentMethod].label} ${formatPriceCurrency(total, isColombia)}`
                      }
                    </Button>
                  </div>
                </div>
              )}

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-4 md:gap-6 mt-6 md:mt-8 text-muted-foreground">
                <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm">
                  <Shield className="h-3 w-3 md:h-4 md:w-4" />
                  <span>{isWholesaleMode ? 'Datos Seguros' : 'SSL Seguro'}</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm">
                  <Truck className="h-3 w-3 md:h-4 md:w-4" />
                  <span>{isWholesaleMode ? 'Envios Nacionales' : 'Envio Rastreable'}</span>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="order-1 lg:order-2 min-w-0">
            {/* CAMBIO CRÍTICO: min-w-0 añadido para evitar desbordamiento */}
            <div className={`bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border ${isWholesaleMode ? 'border-green-200' : 'border-border'} lg:sticky lg:top-8`}>
              {/* CAMBIO: rounded-xl y p-4 en móvil, sticky solo en lg */}
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-lg md:text-xl font-bold text-foreground">
                  {isWholesaleMode ? 'Lista de Pedido' : 'Resumen del Pedido'}
                </h2>
                {isWholesaleMode && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    {getTotalUnits()} uds
                  </span>
                )}
              </div>
              
              {/* Cart Items */}
              <div className="flex flex-col gap-3 md:gap-4 mb-4 md:mb-6 max-h-60 md:max-h-80 overflow-y-auto">
                {/* CAMBIO: max-h-60 en móvil, gap-3 */}
                {displayItems.map((item) => (
                  <div key={item.id} className={`flex gap-3 md:gap-4 p-2.5 md:p-3 ${isWholesaleMode ? 'bg-green-50' : 'bg-muted/30'} rounded-xl min-w-0`}>
                    {/* CAMBIO: min-w-0 añadido, gap y padding reducidos */}
                    <div className="relative h-14 w-14 md:h-16 md:w-16 rounded-lg overflow-hidden flex-shrink-0">
                      {/* CAMBIO: h-14 w-14 en móvil */}
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      <span className={`absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 ${isWholesaleMode ? 'bg-green-600' : 'bg-[#5c2d91]'} text-white text-[10px] md:text-xs font-bold rounded-full flex items-center justify-center`}>
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      {/* CAMBIO: min-w-0 esencial aquí */}
                      <h4 className="font-medium text-foreground text-xs md:text-sm truncate">{item.name}</h4>
                      {/* CAMBIO: text-xs en móvil, truncate forzado */}
                      <p className={`text-xs md:text-sm font-bold ${isWholesaleMode ? 'text-green-600' : 'text-[#e91e8c]'}`}>
                        {formatPriceCurrency((isWholesaleMode ? item.wholesalePrice : item.price) * item.quantity, isColombia)}
                      </p>
                      {isWholesaleMode && (
                        <p className="text-[10px] md:text-xs text-muted-foreground">
                          {formatPriceCurrency(item.wholesalePrice, isColombia)} x {item.quantity} uds
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end justify-between flex-shrink-0">
                      {/* CAMBIO: flex-shrink-0 para que no se comprima */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground hover:text-destructive"
                        onClick={() => isWholesaleMode ? removeFromWholesale(item.id) : removeFromCart(item.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <div className="flex items-center gap-0.5 md:gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5 md:h-6 md:w-6"
                          onClick={() => isWholesaleMode 
                            ? updateWholesaleQuantity(item.id, item.quantity - (isWholesaleMode ? 6 : 1)) 
                            : updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5 md:h-6 md:w-6"
                          onClick={() => isWholesaleMode 
                            ? updateWholesaleQuantity(item.id, item.quantity + (isWholesaleMode ? 6 : 1)) 
                            : updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Discount Code (retail only) */}
              {!isWholesaleMode && (
                <div className="flex gap-2 mb-4 md:mb-6">
                  <Input placeholder="Codigo de descuento" className="rounded-xl h-9 md:h-10 text-sm" />
                  <Button variant="outline" className="rounded-xl px-4 md:px-6 h-9 md:h-10 text-sm">
                    Aplicar
                  </Button>
                </div>
              )}

              {/* Totals */}
              <div className="border-t border-border pt-3 md:pt-4">
                <div className="flex items-center justify-between mb-1.5 md:mb-2">
                  <span className="text-xs md:text-sm text-muted-foreground">Subtotal</span>
                  <span className="text-xs md:text-sm font-medium">{formatPriceCurrency(displayTotal, isColombia)}</span>
                </div>
                {isWholesaleMode ? (
                  <div className="flex items-center justify-between mb-1.5 md:mb-2">
                    <span className="text-xs md:text-sm text-muted-foreground">Total unidades</span>
                    <span className="text-xs md:text-sm font-medium">{getTotalUnits()} uds</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-1.5 md:mb-2">
                      <span className="text-xs md:text-sm text-muted-foreground">Envio</span>
                      <span className={`text-xs md:text-sm ${shippingCost === 0 ? 'text-green-600 font-medium' : ''}`}>
                        {shippingCost === 0 ? 'GRATIS' : formatPriceCurrency(shippingCost, isColombia)}
                      </span>
                    </div>
                    {shippingCost > 0 && (
                      <p className="text-[10px] md:text-xs text-muted-foreground mb-1.5 md:mb-2">
                        Envio gratis en compras mayores a {formatPriceCurrency(150000, isColombia)}
                      </p>
                    )}
                  </>
                )}
                <div className="flex items-center justify-between pt-2 md:pt-3 border-t border-border">
                  <span className="text-base md:text-lg font-bold">{isWholesaleMode ? 'Total Estimado' : 'Total'}</span>
                  <span className={`text-lg md:text-xl font-bold ${isWholesaleMode ? 'text-green-600' : 'text-[#e91e8c]'}`}>
                    {formatPriceCurrency(total, isColombia)}
                  </span>
                </div>
                {isWholesaleMode && (
                  <p className="text-[10px] md:text-xs text-muted-foreground mt-1.5 md:mt-2">
                    * El precio final sera confirmado por nuestro equipo segun disponibilidad
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  )
}

"use client"

import { SIZE_ONE_METER } from "@/lib/catalog-config"
import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, SlidersHorizontal, Grid3X3, LayoutGrid, Heart, ShoppingCart, X, ChevronDown, Store, Building2, Check, Minus, Plus, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/cart-context"
import { allProducts } from "@/lib/products-data"
import { Product as ProductType, ProductVariant } from "@/components/category-page"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useGeolocation, formatPriceCurrency } from "@/lib/geolocation"
import { usdOf } from "@/lib/money"
import { WhatsAppModal } from "@/components/whatsapp-modal"
import { buildProductSlug } from "@/lib/slugify"

const categories = ["Todos", "llaveros", "peluches", "cojines", "latas", "cervicales", "ropa", "floristeria"]

const sortOptions = [
  { value: "featured", label: "Destacados" },
  { value: "newest", label: "Más nuevos" },
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
]

const FEATURES_FALLBACK = ["Suavidad", "Relleno antialérgico", "Durabilidad", "Fácil lavado"]

function mergeProducts(dbProducts: any[]): ProductType[] {
  const staticMap = new Map(allProducts.map(p => [p.id, p]))

  return dbProducts.map(p => {
    const staticP = staticMap.get(p.id)

    const seenLabels = new Set<string>()
    const staticLabelToVariant = new Map(
      (staticP?.variants || []).map((v: any) => [v.label, v])
    )

    const isMiaSam = /Mia la Osa|Sam el Oso/.test(p.name || "")

    const variants = (p.variants || [])
      .filter((v: any) => {
        if (v.label === "#4 - 90cm") return false
        if (isMiaSam && (v.label === "#2 - 40cm" || v.label === "#3 - 60cm")) return false
        if (seenLabels.has(v.label)) return false
        seenLabels.add(v.label)
        return true
      })
      .map((v: any) => {
        const staticVariant = staticLabelToVariant.get(v.label)
        let basePrice = staticVariant?.price ?? v.price ?? p.price
        let baseWholesale = staticVariant?.wholesalePrice ?? v.wholesale_price ?? p.wholesale_price ?? p.price

        if ((/Mia la Osa|Sam el Oso/.test(p.name || "") || [101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122].includes(Number(p.id))) && v.label.includes("#4")) {
          basePrice = SIZE_ONE_METER.priceCop
          baseWholesale = SIZE_ONE_METER.wholesalePriceCop
        }

        return {
          id: String(v.id ?? v.label),
          label: v.label,
          price: basePrice,
          priceUsd: usdOf(basePrice, v.priceUsd ?? staticVariant?.priceUsd, v.price),
          wholesalePrice: baseWholesale,
          wholesalePriceUsd: usdOf(baseWholesale, v.wholesalePriceUsd ?? staticVariant?.wholesalePriceUsd, v.wholesale_price),
        stock: v.stock ?? staticVariant?.stock ?? 0,
      }
      })

      if (/Mia la Osa|Sam el Oso/.test(p.name || "")) {
        const hasV4 = variants.some((v: any) => v.label.includes("#4"))
        if (!hasV4) {
          variants.push({
            id: "v4-" + p.id,
            label: "#4 - 100cm",
            price: SIZE_ONE_METER.priceCop,
            priceUsd: usdOf(SIZE_ONE_METER.priceCop),
            wholesalePrice: SIZE_ONE_METER.wholesalePriceCop,
            wholesalePriceUsd: usdOf(85000),
            stock: 5,
          })
        }
      }

    seenLabels.clear()
    const adultVariants = (p.adult_variants || [])
      .filter((v: any) => {
        if (v.label === "#4 - 90cm") return false
        if (seenLabels.has(v.label)) return false
        seenLabels.add(v.label)
        return true
      })
      .map((v: any) => {
        const staticVariant = staticLabelToVariant.get(v.label)
        const basePrice = staticVariant?.price ?? v.price ?? p.price
        const baseWholesale = staticVariant?.wholesalePrice ?? v.wholesale_price ?? p.wholesale_price ?? p.price
        return {
          id: String(v.id ?? v.label),
          label: v.label,
          price: basePrice,
          priceUsd: usdOf(basePrice, v.priceUsd ?? staticVariant?.priceUsd, v.price),
          wholesalePrice: baseWholesale,
          wholesalePriceUsd: usdOf(baseWholesale, v.wholesalePriceUsd ?? staticVariant?.wholesalePriceUsd, v.wholesale_price),
          stock: v.stock ?? staticVariant?.stock ?? 0,
        }
      })

    seenLabels.clear()
    const childVariants = (p.child_variants || [])
      .filter((v: any) => {
        if (v.label === "#4 - 90cm") return false
        if (seenLabels.has(v.label)) return false
        seenLabels.add(v.label)
        return true
      })
      .map((v: any) => {
        const staticVariant = staticLabelToVariant.get(v.label)
        const basePrice = staticVariant?.price ?? v.price ?? p.price
        const baseWholesale = staticVariant?.wholesalePrice ?? v.wholesale_price ?? p.wholesale_price ?? p.price
        return {
          id: String(v.id ?? v.label),
          label: v.label,
          price: basePrice,
          priceUsd: usdOf(basePrice, v.priceUsd ?? staticVariant?.priceUsd, v.price),
          wholesalePrice: baseWholesale,
          wholesalePriceUsd: usdOf(baseWholesale, v.wholesalePriceUsd ?? staticVariant?.wholesalePriceUsd, v.wholesale_price),
          stock: v.stock ?? staticVariant?.stock ?? 0,
        }
      })

    return {
      id: p.id,
      name: p.name,
      price: p.price,
      priceUsd: usdOf(p.price, p.priceUsd),
      originalPrice: p.original_price,
      image: p.image,
      images: staticP?.images,
      badge: p.badge,
      badgeColor: p.badge_color,
      variants: variants.length > 0 ? variants : undefined,
      category: p.category,
      adultVariants: adultVariants.length > 0 ? adultVariants : undefined,
      childVariants: childVariants.length > 0 ? childVariants : undefined,
      adultImages: p.adult_images,
      childImages: p.child_images,
      features: staticP?.features || FEATURES_FALLBACK,
      stock: p.stock,
      wholesalePrice: p.wholesale_price ?? p.price,
      wholesalePriceUsd: usdOf(p.wholesale_price ?? p.price, p.wholesalePriceUsd),
      isNew: !!p.is_new,
      isSale: !!p.is_sale,
      minWholesale: p.min_wholesale ?? 3,
    }
  })
}

export default function TiendaClient({ initialProducts }: { initialProducts: any[] }) {
  const { addToCart, addToWholesale, purchaseMode, setPurchaseMode } = useCart()
  const products = useMemo(() => mergeProducts(initialProducts), [initialProducts])
  const { isColombia } = useGeolocation()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [sortBy, setSortBy] = useState("featured")
  const [gridCols, setGridCols] = useState<3 | 4>(4)
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000])
  const [showOnlyNew, setShowOnlyNew] = useState(false)
  // El filtro "En oferta" queda oculto: hoy no hay ofertas y el filtro no cambia ningun precio.
  const SHOW_SALE_FILTER = false
  const [showOnlySale, setShowOnlySale] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [addedProducts, setAddedProducts] = useState<Record<number, boolean>>({})
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [selectedVariants, setSelectedVariants] = useState<Record<number, string>>({})
  const [variantTypes, setVariantTypes] = useState<Record<number, "adult" | "child">>({})
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false)
  const [whatsAppMessage, setWhatsAppMessage] = useState("")

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (selectedCategory !== "Todos") {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    if (showOnlyNew) {
      filtered = filtered.filter((p) => p.isNew)
    }

    if (showOnlySale) {
      filtered = filtered.filter((p) => p.isSale)
    }

    switch (sortBy) {
      case "newest":
        filtered = filtered.filter((p) => p.isNew).concat(filtered.filter((p) => !p.isNew))
        break
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
        break
    }

    return filtered
  }, [products, searchQuery, selectedCategory, sortBy, priceRange, showOnlyNew, showOnlySale])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const getQuantity = (productId: number) => quantities[productId] || 3

  const updateQuantity = (productId: number, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] || 3
      const next = Math.max(3, current + delta)
      return { ...prev, [productId]: next }
    })
  }

  const getSelectedVariant = (product: ProductType): ProductVariant | null => {
    const variants = getCurrentVariants(product)
    if (!variants || variants.length === 0) return null
    const selectedId = selectedVariants[product.id]
    return variants.find(v => v.id === selectedId) || variants[0]
  }

  const getCurrentVariants = (product: ProductType): ProductVariant[] => {
    const currentType = variantTypes[product.id] || null
    if (currentType === "child") return product.childVariants || []
    if (currentType === "adult") return product.adultVariants || []
    return product.variants || []
  }

  const getVariantStock = (variant: ProductVariant | null): number => {
    if (!variant) return Infinity
    return variant.stock ?? Infinity
  }

  const getProductPrice = (product: ProductType): number => {
    const variant = getSelectedVariant(product)
    if (variant) {
      return purchaseMode === "wholesale" ? variant.wholesalePrice : variant.price
    }
    return purchaseMode === "wholesale" ? (product.wholesalePrice || Math.round(product.price * 0.7)) : product.price
  }

  const getProductPriceUsd = (product: ProductType): number => {
    const variant = getSelectedVariant(product)
    if (variant) {
      const cop = purchaseMode === "wholesale" ? variant.wholesalePrice : variant.price
      const usd = purchaseMode === "wholesale" ? variant.wholesalePriceUsd : variant.priceUsd
      return usdOf(cop, usd)
    }
    const cop = purchaseMode === "wholesale" ? (product.wholesalePrice || Math.round(product.price * 0.7)) : product.price
    const usd = purchaseMode === "wholesale" ? product.wholesalePriceUsd : product.priceUsd
    return usdOf(cop, usd)
  }

  const handleAddToCart = (product: ProductType) => {
    const variant = getSelectedVariant(product)
    const price = getProductPrice(product)
    const variantLabel = variant ? ` - ${variant.label}` : ""
    const currentType = variantTypes[product.id] || null
    const cartImage = currentType === "child"
      ? (product.childImages?.[0] || product.image)
      : (product.adultImages?.[0] || product.images?.[0] || product.image)

    if (purchaseMode === "wholesale") {
      const qty = getQuantity(product.id)
      const maxStock = getVariantStock(variant)
      const finalQty = maxStock !== Infinity ? Math.min(qty, maxStock) : qty
      addToWholesale({
        id: variant ? parseInt(`${product.id}${variant.id.replace(/\D/g, '')}`) : product.id,
        productId: product.id,
        name: `${product.name}${variantLabel}`,
        price: price,
        priceUsd: getProductPriceUsd(product),
        wholesalePrice: price,
        wholesalePriceUsd: getProductPriceUsd(product),
        image: cartImage,
        category: product.category!
      }, finalQty)
    } else {
      addToCart({
        id: variant ? parseInt(`${product.id}${variant.id.replace(/\D/g, '')}`) : product.id,
        productId: product.id,
        name: `${product.name}${variantLabel}`,
        price: price,
        priceUsd: getProductPriceUsd(product),
        wholesalePrice: price,
        wholesalePriceUsd: getProductPriceUsd(product),
        image: cartImage,
        category: product.category!
      })
    }

    setAddedProducts(prev => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedProducts(prev => ({ ...prev, [product.id]: false }))
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Encabezado */}
      <section className="bg-background pt-10 pb-6 md:pt-14">
        <div className="container mx-auto px-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Tienda
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Nuestra tienda
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Llaveros, peluches, cojines, latas y cervicales. Hechos en nuestro taller con los
            mejores materiales.
          </p>

          <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
            <button
              onClick={() => setPurchaseMode("retail")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
                purchaseMode === "retail"
                  ? "bg-[#1a1618] text-white"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Store className="h-4 w-4" />
              Al detal
            </button>
            <button
              onClick={() => setPurchaseMode("wholesale")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
                purchaseMode === "wholesale"
                  ? "bg-[#1a1618] text-white"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Building2 className="h-4 w-4" />
              Al mayor
            </button>
          </div>

          {purchaseMode === "wholesale" && (
            <p className="mt-3 text-sm text-muted-foreground">
              Precios especiales para mayoristas, mínimo 3 unidades por referencia.
            </p>
          )}
        </div>
      </section>

      {/* Filters Bar */}
      <section className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                    selectedCategory === category
                      ? "bg-primary text-white"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtros
              </Button>

              <div className="hidden md:flex items-center gap-1 border rounded-lg p-1">
                <button
                  onClick={() => setGridCols(3)}
                  className={cn(
                    "p-1.5 rounded",
                    gridCols === 3 ? "bg-primary text-white" : "hover:bg-muted"
                  )}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setGridCols(4)}
                  className={cn(
                    "p-1.5 rounded",
                    gridCols === 4 ? "bg-primary text-white" : "hover:bg-muted"
                  )}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border rounded-lg px-4 py-2 pr-8 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Extended Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Precio:</span>
                <Input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0] || ""}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-24 h-9"
                />
                <span>-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1] || ""}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-24 h-9"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOnlyNew}
                  onChange={(e) => setShowOnlyNew(e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm">Solo nuevos</span>
              </label>

              {/* Oculta hasta que haya ofertas de verdad: un filtro que dice
                  "oferta" y muestra precio normal es una promesa que no se cumple. */}
              {SHOW_SALE_FILTER && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOnlySale}
                  onChange={(e) => setShowOnlySale(e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm">En oferta</span>
              </label>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("Todos")
                  setPriceRange([0, 100000])
                  setShowOnlyNew(false)
                  setShowOnlySale(false)
                }}
                className="text-primary"
              >
                <X className="h-4 w-4 mr-1" />
                Limpiar filtros
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No encontramos productos</h3>
              <p className="text-muted-foreground mb-4">
                Intenta cambiar los filtros o buscar algo diferente
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("Todos")
                  setPriceRange([0, 100000])
                  setShowOnlyNew(false)
                  setShowOnlySale(false)
                }}
              >
                Ver todos los productos
              </Button>
            </div>
          ) : (
            <div
              className={cn(
                "grid gap-3 md:gap-6",
                gridCols === 3
                  ? "grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              )}
            >
              {filteredProducts.map((product) => {
                const currentPrice = getProductPrice(product)
                const selectedVariant = getSelectedVariant(product)

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border transition-colors hover:border-primary"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden bg-gray-50">
                      {(() => {
                        const currentType = variantTypes[product.id] || null
                        const displayImage = currentType === "child"
                          ? (product.childImages?.[0] || product.image)
                          : (product.adultImages?.[0] || product.images?.[0] || product.image)
                        return (
                          <Image
                            src={displayImage}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        )
                      })()}

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.isNew && (
                          <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                            NUEVO
                          </span>
                        )}
                        {false && (
                          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                          </span>
                        )}
                      </div>

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className={cn(
                          "absolute top-2 right-2 p-2.5 rounded-full transition-all",
                          favorites.includes(product.id)
                            ? "bg-primary text-white"
                            : "bg-white/80 hover:bg-white text-gray-600"
                        )}
                      >
                        <Heart
                          className={cn(
                            "h-5 w-5",
                            favorites.includes(product.id) && "fill-current"
                          )}
                        />
                      </button>

                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-3 md:p-4">
                      <span className="text-[11px] text-primary font-medium uppercase tracking-wide">
                        {product.category}
                      </span>
                      <h3 className="font-medium text-base md:text-lg leading-snug mt-0.5 text-foreground">
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className="mt-2">
                      </div>


                      {purchaseMode === "wholesale" && (
                      <>
                      {/* Stock indicator */}
                      {selectedVariant?.stock !== undefined && selectedVariant.stock < 10 ? (
                        <div className="text-xs text-orange-600 mt-2">
                          Quedan pocas unidades de esta opción
                        </div>
                      ) : product.variants && product.variants.length > 0 && selectedVariant ? (
                        selectedVariant.stock !== undefined && selectedVariant.stock > 0 ? null : (
                          <div className="text-xs text-muted-foreground mt-2">Agotado</div>
                        )
                      ) : product.stock !== undefined ? (
                        product.stock > 0 ? null : (
                          <div className="text-xs text-muted-foreground mt-2">Agotado</div>
                        )
                      ) : null}

                      {/* Variant Type Selector */}
                      {product.adultVariants && product.childVariants && (
                        <div className="mb-3">
                          <p className="text-xs text-muted-foreground mb-1.5">Tipo:</p>
                          <div className="flex gap-1">
                            <button
                              onClick={() => setVariantTypes(prev => ({ ...prev, [product.id]: "adult" }))}
                              className={`px-3 py-1 text-xs rounded-md border transition-all ${
                                variantTypes[product.id] !== "child"
                                  ? purchaseMode === "wholesale"
                                    ? "border-green-500 bg-green-50 text-green-700"
                                    : "border-primary bg-primary/10 text-primary"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              Adulto
                            </button>
                            <button
                              onClick={() => setVariantTypes(prev => ({ ...prev, [product.id]: "child" }))}
                              className={`px-3 py-1 text-xs rounded-md border transition-all ${
                                variantTypes[product.id] === "child"
                                  ? purchaseMode === "wholesale"
                                    ? "border-green-500 bg-green-50 text-green-700"
                                    : "border-primary bg-primary/10 text-primary"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              Niño
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Variant Selector */}
                      {product.adultVariants && product.childVariants && variantTypes[product.id]
                        ? getCurrentVariants(product).length > 0 && (
                            <div className="mb-3">
                              
                              <select
                                value={selectedVariant?.id || getCurrentVariants(product)[0]?.id || ""}
                                onChange={(e) => setSelectedVariants(prev => ({ ...prev, [product.id]: e.target.value }))}
                                className="w-full h-10 text-sm border border-border rounded-md bg-white px-2"
                              >
                                {Array.from(new Map(getCurrentVariants(product).map(v => [v.label, v])).values()).map((variant) => (
                                  <option key={variant.id} value={variant.id}>{variant.label}</option>
                                ))}
                              </select>
                            </div>
                          )
                        : product.variants && product.variants.length > 0 && (
                            <div className="mb-3">
                              
                              <select
                                value={selectedVariant?.id || product.variants![0]?.id || ""}
                                onChange={(e) => setSelectedVariants(prev => ({ ...prev, [product.id]: e.target.value }))}
                                className="w-full h-10 text-sm border border-border rounded-md bg-white px-2"
                              >
                                {Array.from(new Map(product.variants.map(v => [v.label, v])).values()).map((variant) => (
                                  <option key={variant.id} value={variant.id}>{variant.label}</option>
                                ))}
                              </select>
                            </div>
                          )}

                      </>
                      )}

                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className={`text-lg md:text-xl font-semibold ${purchaseMode === "wholesale" ? "text-green-600" : "text-foreground"}`}>
                            {formatPriceCurrency(currentPrice, isColombia, getProductPriceUsd(product))}
                          </span>
                          
                        </div>
                        {purchaseMode === "wholesale" && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            Mayorista
                          </span>
                        )}
                      </div>

                      {/* Quantity selector for wholesale */}
                      {purchaseMode === "wholesale" && (
                        <div className="flex items-center justify-center gap-2 mb-3">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(product.id, -6)}
                            disabled={getQuantity(product.id) <= 3}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center font-medium text-sm">
                            {getQuantity(product.id)} uds
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(product.id, 6)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      )}

                      {purchaseMode === "wholesale" ? (
                      <div className="flex items-center gap-2">
                        <Button
                          aria-label={addedProducts[product.id] ? 'Producto agregado' : 'Agregar al carrito'}
                          className={cn(
                            "h-11 min-w-0 flex-1 px-2 text-sm text-white transition-all",
                            addedProducts[product.id]
                              ? 'bg-green-600 hover:bg-green-700'
                              : purchaseMode === "wholesale"
                                ? 'bg-green-600 hover:bg-green-700'
                                : 'bg-[#1a1618] hover:bg-[#1a1618]/90'
                          )}
                          onClick={() => handleAddToCart(product)}
                        >
                          {addedProducts[product.id] ? <Check className="hidden h-4 w-4 sm:block" /> : <ShoppingCart className="hidden h-4 w-4 sm:block" />}
                          <span className="truncate sm:ml-1.5">
                            {addedProducts[product.id] ? "Agregado" : purchaseMode === "wholesale" ? "Agregar al pedido" : "Agregar"}
                          </span>
                        </Button>
                        <Button
                          aria-label="Pedir por WhatsApp"
                          variant="outline"
                          className="h-11 w-11 shrink-0 p-0 border-green-600 text-green-700 hover:bg-green-50"
                          onClick={() => {
                            setWhatsAppMessage(encodeURIComponent(`Hola, quiero pedir: ${product.name}${selectedVariant?.label ? ` - ${selectedVariant.label}` : ""}\nPrecio: ${formatPriceCurrency(getProductPrice(product), isColombia, getProductPriceUsd(product))}\nModo: ${purchaseMode === "wholesale" ? "Al mayor" : "Al detal"}`))
                            setIsWhatsAppOpen(true)
                          }}
                        >
                          <MessageCircle className="h-5 w-5" />
                        </Button>
                      </div>
                      ) : (
                        <Link
                          href={`/${(product.category || "").toLowerCase()}/${buildProductSlug(product.name)}`}
                          className="mt-auto flex h-11 w-full items-center justify-center rounded-md bg-[#1a1618] text-sm font-medium text-white transition-colors hover:bg-[#1a1618]/90"
                        >
                          Ver
                        </Link>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="gap-2">
                Cargar más productos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#1a1618] py-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Buscas un peluche personalizado?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Creamos productos únicos para tu marca o evento especial. Desde 200 unidades con tu diseño exclusivo.
          </p>
          <Link href="/contacto">
            <Button size="lg" className="bg-white text-[#1a1618] hover:bg-white/90 font-semibold">
              Solicitar cotización
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppModal isOpen={isWhatsAppOpen} onClose={() => setIsWhatsAppOpen(false)} message={whatsAppMessage} />
    </main>
  )
                          }

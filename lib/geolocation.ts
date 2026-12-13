'use client'

import { useEffect, useState } from "react"

import { amountIn, formatAmount, type Currency } from "@/lib/money"

/** Moneda del visitante. Colombia en pesos, el resto (Venezuela incluida) en dolares. */
export function useCurrency() {
  const { isColombia, isLoading, debug } = useGeolocation()
  return { currency: (isColombia ? "COP" : "USD") as Currency, isColombia, isLoading, debug }
}

export function useGeolocation(vercelCountry?: string | null) {
  const [isColombia, setIsColombia] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [debug, setDebug] = useState<any>(null)

  useEffect(() => {
    let cancelled = false

    async function detect() {
      if (vercelCountry) {
        const detected = vercelCountry.toUpperCase() === "CO"
        const country = vercelCountry.toUpperCase()
        setIsColombia(detected)
        setDebug({
          country,
          source: "vercel",
          finalIsColombia: detected,
        })
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch("/api/geolocation")
        const data = await response.json()
        if (cancelled) return

        const fromIp = data.source !== "vercel"
        const country = data.country || ""
        const finalIsColombia = !!data.isColombia

        setIsColombia(finalIsColombia)
        setDebug({
          ip: data.debug?.ip || null,
          country,
          fromIp,
          source: data.source || "ipapi",
          finalIsColombia,
        })
      } catch (error) {
        if (cancelled) return
        setIsColombia(true)
        setDebug({
          ip: null,
          country: null,
          fromIp: false,
          source: null,
          finalIsColombia: true,
        })
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    detect()
    return () => {
      cancelled = true
    }
  }, [vercelCountry])

  return { isColombia, isLoading, debug }
}

/**
 * Pinta un precio en la moneda del visitante. `usd` es el precio en dolares
 * guardado del producto o la variante; si no se pasa, se usa la equivalencia
 * fija de siembra (50.000 = 12), nunca la tasa del dia.
 */
export function formatPriceCurrency(price: number, isColombia: boolean, usd?: number | null) {
  const currency: Currency = isColombia ? "COP" : "USD"
  return formatAmount(amountIn(currency, price, usd), currency)
}

"use client"

import { useEffect, useState } from "react"
import { PROMO_ENDS_AT, PROMO_END_LABEL } from "@/lib/promo-24-diciembre"

interface Props {
  /** Hora del servidor al renderizar, en ISO. Sirve para no depender del reloj del telefono. */
  serverNowIso?: string
  /** Se llama una sola vez, cuando el contador llega a cero. */
  onExpire?: () => void
  compact?: boolean
}

function partes(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
  }
}

/**
 * Contador de la promo del 24 de diciembre.
 *
 * La fecha de corte se importa de lib/promo-24-diciembre.ts: no hay ninguna
 * fecha escrita aqui. Al montar se calcula la diferencia entre el reloj del
 * servidor y el del navegador, y se cuenta contra esa diferencia, asi que un
 * telefono con la hora mal no adelanta ni atrasa el final.
 *
 * Cuando llega a cero se deja de pintar el contador y aparece el aviso de que
 * la promocion termino. Avisa a la pagina con onExpire para que el precio
 * cambie en el momento, sin recargar.
 */
export default function PromoCountdown({ serverNowIso, onExpire, compact = false }: Props) {
  const [restante, setRestante] = useState<number | null>(null)
  const [offset, setOffset] = useState(0)

  // Diferencia reloj del servidor - reloj del navegador, calculada una vez.
  useEffect(() => {
    if (!serverNowIso) return
    const server = new Date(serverNowIso).getTime()
    if (Number.isFinite(server)) setOffset(server - Date.now())
  }, [serverNowIso])

  useEffect(() => {
    let avisado = false
    const tick = () => {
      const ahora = Date.now() + offset
      const falta = PROMO_ENDS_AT.getTime() - ahora
      setRestante(falta)
      if (falta <= 0 && !avisado) {
        avisado = true
        onExpire?.()
      }
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [offset, onExpire])

  // Antes de hidratar no se pinta nada: evita el salto de tamaño y el texto raro.
  if (restante === null) {
    return <div className={compact ? "h-[52px]" : "h-[92px]"} aria-hidden="true" />
  }

  if (restante <= 0) {
    return (
      <div className="rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm">
        <p className="font-semibold">La promoción de Navidad ya terminó.</p>
        <p className="text-muted-foreground">
          El peluche de 1 metro volvió a su precio de siempre. Los de 40 cm y 60 cm no cambiaron.
        </p>
      </div>
    )
  }

  const p = partes(restante)
  const cajas = [
    { valor: p.dias, etiqueta: "días" },
    { valor: p.horas, etiqueta: "horas" },
    { valor: p.minutos, etiqueta: "min" },
    { valor: p.segundos, etiqueta: "seg" },
  ]

  return (
    <div className="rounded-xl border-2 border-primary bg-primary/5 px-4 py-3">
      <p className="text-sm font-semibold">
        La promo termina el {PROMO_END_LABEL}. Falta:
      </p>
      <div className="mt-2 flex items-stretch gap-2">
        {cajas.map((c) => (
          <div key={c.etiqueta} className="flex-1 rounded-lg bg-background px-1 py-2 text-center">
            <span
              className="block text-xl font-bold leading-none tabular-nums"
              style={{ fontVariantNumeric: "tabular-nums", minWidth: "2ch" }}
            >
              {String(c.valor).padStart(2, "0")}
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-wide text-muted-foreground">
              {c.etiqueta}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

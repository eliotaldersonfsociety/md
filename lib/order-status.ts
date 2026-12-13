// Estados del pedido: lo que ve el cliente en la pagina de consulta.
// El orden de FLOW es el camino normal de un pedido.

export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"

export const ORDER_FLOW: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"]

export const ORDER_STATUS: Record<string, { label: string; detail: string }> = {
  pending: { label: "Recibido", detail: "Recibimos tu pedido. Estamos esperando el pago." },
  confirmed: { label: "Pago revisado", detail: "Verificamos tu pago y el pedido quedo confirmado." },
  processing: { label: "En preparacion", detail: "Estamos preparando tu pedido en la fabrica." },
  shipped: { label: "Despachado", detail: "Tu pedido salio con la transportadora." },
  delivered: { label: "Entregado", detail: "Tu pedido llego a su destino." },
  cancelled: { label: "Cancelado", detail: "Este pedido fue cancelado." },
  // Valor viejo del panel: se sigue mostrando bien.
  completed: { label: "Entregado", detail: "Tu pedido llego a su destino." },
}

export function statusLabel(status: string): string {
  return ORDER_STATUS[status]?.label || status
}

export function statusDetail(status: string): string {
  return ORDER_STATUS[status]?.detail || ""
}

/** Posicion del estado en el camino normal; -1 si no esta en el camino (cancelado). */
export function statusStep(status: string): number {
  const normalized = status === "completed" ? "delivered" : status
  return ORDER_FLOW.indexOf(normalized as OrderStatus)
}

/** Formato que se le muestra al cliente: MD-XXXXX-XXXXX. */
export function formatOrderCode(code: string): string {
  const clean = normalizeOrderCode(code)
  if (clean.length !== 10) return code
  return `MD-${clean.slice(0, 5)}-${clean.slice(5)}`
}

/** Lo que se guarda y con lo que se busca: sin guiones, en mayusculas. */
export function normalizeOrderCode(code: string): string {
  return String(code || "")
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/^MD/, "")
}

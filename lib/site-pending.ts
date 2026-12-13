// Datos que solo el dueño del negocio puede confirmar.
// Mientras tengan este valor, la web muestra "Por confirmar".
// Para completarlos, cambia SOLO los valores de este archivo.
export const POR_CONFIRMAR = "Por confirmar"

export const PENDIENTE = {
  // Dirección física real del negocio (para el dato estructurado y la página de contacto).
  direccion: POR_CONFIRMAR,
  // Tarifa de envío exacta por zona (hoy la web cobra un fijo y no promete envío gratis).
  tarifaEnvio: POR_CONFIRMAR,
  // Días hábiles de entrega por ciudad.
  tiempoEntrega: POR_CONFIRMAR,
  // Instrucciones de lavado y materiales (palabras del dueño, 9 dic 2026).
  lavado: "Se puede lavar a máquina o como prefieras. Todas nuestras telas son hipoalergénicas, de alta calidad y no se descolorizan.",
  // Teléfono principal (hay dos en el sitio: +57 311 281 4787 y +58 422 178 2843).
  telefonoPrincipal: POR_CONFIRMAR,
}

export const isPendiente = (v: string) => v === POR_CONFIRMAR

// Estos datos ya están en la página /envios del sitio.
export const ENVIO = {
  transportadoras: "Colombia: Interrapidísimo y Servientrega. Venezuela: MRW, Zoom y Tealca.",
  costo: "El envío se cotiza según la ciudad y se suma al total.",
}

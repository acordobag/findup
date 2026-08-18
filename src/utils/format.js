export function formatColones(monto) {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  }).format(monto || 0)
}

export function esMesActual(fechaIso) {
  const fecha = new Date(fechaIso)
  const hoy = new Date()
  return fecha.getMonth() === hoy.getMonth() && fecha.getFullYear() === hoy.getFullYear()
}

export function formatFecha(fechaIso) {
  return new Date(fechaIso).toLocaleDateString('es-CR', {
    day: '2-digit',
    month: 'short',
  })
}

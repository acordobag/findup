export function calcPuntos(state) {
  const puntosCursos = state.cursosCompletados.length * 50
  const puntosMetas = state.metas.filter((m) => m.montoActual >= m.montoObjetivo).length * 100
  return puntosCursos + puntosMetas
}

export function calcNivelGamificacion(puntos) {
  if (puntos >= 500) return 4
  if (puntos >= 250) return 3
  if (puntos >= 100) return 2
  return 1
}

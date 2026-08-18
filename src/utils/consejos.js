// Consejos basados en reglas simples sobre el estado local del usuario.
// No es inteligencia artificial: son condicionales fijos, a propósito, para no prometer algo que no hacemos.
export function getConsejo(state, ingresosMes, gastosMes) {
  const totalDeuda = state.deudas.reduce((sum, d) => sum + d.saldo, 0)

  if (ingresosMes > 0 && gastosMes > ingresosMes) {
    return '⚠️ Este mes gastaste más de lo que ingresaste. Revisa tus gastos en "Deseos" antes de que se acumulen como deuda.'
  }
  if (totalDeuda > 0) {
    return `💳 Tienes ₡${totalDeuda.toLocaleString('es-CR')} en deudas activas. Destina cualquier ingreso extra a pagarlas antes de gastar en algo nuevo.`
  }
  if (state.perfil && state.perfil.puntaje < 40) {
    return '📋 Empieza por registrar todos tus gastos esta semana desde el botón + para ver en qué se va tu dinero.'
  }
  if (state.metas.length === 0) {
    return '🎯 Crea tu primera meta de ahorro: te ayuda a mantenerte motivado y a no gastar por impulso.'
  }
  return '✅ Vas bien. Sigue registrando tus movimientos a diario para mantener tu salud financiera.'
}

/**
 * format.js — utilidades de formato y saneamiento.
 * No conoce componentes ni estilos: se puede reutilizar en cualquier clon.
 */

import { store } from '../config/store.config.js'

const currencyFormatter = new Intl.NumberFormat(store.locale, {
  style: 'currency',
  currency: store.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

const QUIET_CURRENCY = {
  style: 'currency',
  currency: store.currency,
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
}

/** $72.00 · $1,240 */
export function formatCurrency(value) {
  return currencyFormatter.format(Number(value) || 0)
}

/** Prefijo compacto para badges: +$10 / −$6 / Incluido */
export function formatDelta(value) {
  const n = Number(value) || 0
  if (n === 0) return null
  const sign = n > 0 ? '+' : '−'
  return `${sign}${Math.abs(n).toLocaleString(store.locale, QUIET_CURRENCY)}`
}

/** Horario legible a partir de la config: "Hoy 8:00 – 21:00" o el estado cerrado. */
export function formatSchedule(hours = []) {
  if (!hours.length) return ''
  return hours.map((slot) => `${slot.days}: ${slot.time}`).join(' · ')
}

/** Fecha y hora del pedido en la zona horaria del negocio. */
export function formatOrderDate(date = new Date()) {
  return new Intl.DateTimeFormat(store.locale, {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: store.timeZone,
  }).format(date)
}

/** "2 caramelos" / "1 salsa" — plurales simples para resúmenes de opciones. */
export function joinLabels(labels = []) {
  return labels.filter(Boolean).join(' · ')
}

/** Id único para las líneas del carrito (sin depender de crypto en navegadores viejos). */
export function createId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 8)
  return `${prefix}_${Date.now().toString(36)}${rand}`
}

/** Redondea a centavos para evitar 0.30000000000000004 en los totales. */
export function roundMoney(value) {
  return Math.round((Number(value) || 0) * 100) / 100
}

/** Normaliza un teléfono a solo dígitos (para mensajes y enlaces). */
export function normalizePhone(phone = '') {
  return String(phone).replace(/[^\d+]/g, '')
}

/** URL de teléfono para protocolo tel: — respeta el "+". */
export function toTelHref(phone = '') {
  const clean = normalizePhone(phone)
  return `tel:${clean.startsWith('+') ? clean : `+${clean}`}`
}

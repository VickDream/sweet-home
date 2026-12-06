/**
 * useCart.js — corazón del motor de pedidos.
 * Responsabilidades: líneas del carrito, cantidades, personalizaciones (tamaño,
 * leche, toppings, jarabes, extras), totales, modalidad de entrega y persistencia
 * en localStorage. NO importa estilos ni componentes.
 */

import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  store,
  fulfillment,
  payments,
  modifiers as modifierConfig,
  products as catalog,
  formatCurrency,
} from '../config/store.config.js'
import { createId, roundMoney } from '../utils/format.js'
import { buildOrderLink, describeDestination } from '../utils/whatsappBuilder.js'

const STORAGE_VERSION = 1

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const productById = new Map(catalog.map((product) => [product.id, product]))
const modeById = new Map(fulfillment.modes.map((mode) => [mode.id, mode]))
const paymentById = new Map(payments.methods.map((method) => [method.id, method]))

function optionMap(group) {
  return new Map(group.options.map((option) => [option.id, option]))
}

const toppingOptions = optionMap(modifierConfig.toppings)
const syrupOptions = optionMap(modifierConfig.syrups)
const extraOptions = optionMap(modifierConfig.extras)
const milkOptions = optionMap(modifierConfig.milk)

function priceOfOption(map, id) {
  return map.get(id)?.priceDelta ?? 0
}

export function createInitialDraft() {
  return {
    mode: fulfillment.defaultMode,
    table: '',
    pickupSlot: fulfillment.pickupSlots[0] || '',
    name: '',
    phone: '',
    address: '',
    neighborhood: '',
    payment: payments.defaultMethod,
    orderNotes: '',
  }
}

const initialState = { items: [], draft: createInitialDraft() }

/* -------------------------------------------------------------------------- */
/*  Cálculos                                                                  */
/* -------------------------------------------------------------------------- */

/** Precio unitario = base + tamaño + leche + extras + toppings/jarabes fuera de lo incluido. */
export function computeUnitPrice(item) {
  const product = productById.get(item.productId)
  if (!product) return 0

  const size = product.sizes?.find((s) => s.id === item.sizeId)
  const sizeDelta = size?.priceDelta ?? 0
  const milkDelta = item.milkId ? priceOfOption(milkOptions, item.milkId) : 0

  const extrasDelta = (item.extraIds || []).reduce(
    (sum, id) => sum + priceOfOption(extraOptions, id),
    0,
  )

  const freeToppings =
    product.freeToppings !== undefined
      ? product.freeToppings
      : modifierConfig.toppings.freeCount || 0
  const freeSyrups =
    product.freeSyrups !== undefined
      ? product.freeSyrups
      : modifierConfig.syrups.freeCount || 0

  const toppingsDelta = (item.toppingIds || []).reduce(
    (sum, id, index) =>
      index < freeToppings ? sum : sum + priceOfOption(toppingOptions, id),
    0,
  )
  const syrupsDelta = (item.syrupIds || []).reduce(
    (sum, id, index) => (index < freeSyrups ? sum : sum + priceOfOption(syrupOptions, id)),
    0,
  )

  return roundMoney(
    product.price + sizeDelta + milkDelta + extrasDelta + toppingsDelta + syrupsDelta,
  )
}

/** Datos "humanos" de la línea, usados en el ticket y en la UI. */
export function describeItem(item) {
  const product = productById.get(item.productId) || {}
  const size = product.sizes?.find((s) => s.id === item.sizeId)
  const milk = item.milkId ? milkOptions.get(item.milkId) : null
  const toppingLabels = (item.toppingIds || []).map((id) => toppingOptions.get(id)?.label).filter(Boolean)
  const syrupLabels = (item.syrupIds || []).map((id) => syrupOptions.get(id)?.label).filter(Boolean)
  const extraLabels = (item.extraIds || []).map((id) => extraOptions.get(id)?.label).filter(Boolean)

  return {
    sizeLabel: size?.label || '',
    milkLabel: milk?.label || '',
    toppingLabels,
    syrupLabels,
    extraLabels,
  }
}

/** Firma estable para agrupar líneas idénticas. */
function signatureOf(item) {
  return JSON.stringify({
    productId: item.productId,
    sizeId: item.sizeId,
    milkId: item.milkId,
    toppingIds: item.toppingIds || [],
    syrupIds: item.syrupIds || [],
    extraIds: item.extraIds || [],
    notes: item.notes || '',
  })
}

/** Snapshot serializable de la línea (lo que el carrito necesita para pintarse). */
function toLine(input) {
  const product = productById.get(input.productId)
  const base = {
    id: createId('line'),
    productId: input.productId,
    name: product?.name || 'Producto',
    image: product?.image || '',
    categoryId: product?.categoryId || '',
    sizeId: input.sizeId || '',
    milkId: input.milkId || '',
    toppingIds: [...(input.toppingIds || [])],
    syrupIds: [...(input.syrupIds || [])],
    extraIds: [...(input.extraIds || [])],
    notes: (input.notes || '').trim().slice(0, modifierConfig.notes.maxLength),
    quantity: Math.max(1, Number(input.quantity) || 1),
  }
  const unitPrice = computeUnitPrice(base)
  return { ...base, ...describeItem(base), unitPrice, lineTotal: roundMoney(unitPrice * base.quantity) }
}

/* -------------------------------------------------------------------------- */
/*  Reducer                                                                   */
/* -------------------------------------------------------------------------- */

function withSignature(line) {
  return { ...line, signature: signatureOf(line) }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const line = withSignature(toLine(action.payload))
      const existing = state.items.find((item) => item.signature === line.signature)
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.signature === line.signature
              ? {
                ...item,
                quantity: item.quantity + line.quantity,
                lineTotal: roundMoney(item.unitPrice * (item.quantity + line.quantity)),
              }
              : item,
          ),
        }
      }
      return { ...state, items: [...state.items, line] }
    }

    case 'increment':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity + 1, lineTotal: roundMoney(item.unitPrice * (item.quantity + 1)) }
            : item,
        ),
      }

    case 'decrement':
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity - 1, lineTotal: roundMoney(item.unitPrice * (item.quantity - 1)) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      }

    case 'remove':
      return { ...state, items: state.items.filter((item) => item.id !== action.id) }

    case 'clear':
      return { ...state, items: [] }

    case 'draft':
      return { ...state, draft: { ...state.draft, ...action.patch } }

    case 'resetDraft':
      return { ...state, draft: createInitialDraft() }

    /* Restaura desde localStorage, revalidando contra el catálogo actual:
       si un producto o una opción ya no existe, la línea se descarta o se limpia. */
    case 'hydrate': {
      const saved = action.payload || {}
      const draft = { ...createInitialDraft(), ...(saved.draft || {}) }

      const items = (Array.isArray(saved.items) ? saved.items : [])
        .filter((item) => productById.has(item.productId))
        .map((item) => {
          const product = productById.get(item.productId)
          const sizeValid = product.sizes?.some((s) => s.id === item.sizeId) ?? false
          const safe = {
            productId: item.productId,
            sizeId: sizeValid ? item.sizeId : product.sizes?.[0]?.id || '',
            milkId: milkOptions.has(item.milkId) ? item.milkId : '',
            toppingIds: (item.toppingIds || []).filter((id) => toppingOptions.has(id)),
            syrupIds: (item.syrupIds || []).filter((id) => syrupOptions.has(id)),
            extraIds: (item.extraIds || []).filter((id) => extraOptions.has(id)),
            notes: item.notes || '',
            quantity: item.quantity,
          }
          const { id: _savedId, ...rest } = withSignature(toLine(safe))
          return { ...rest, id: item.id || createId('line'), signature: signatureOf(rest) }
        })

      return { items, draft }
    }

    default:
      return state
  }
}

/* -------------------------------------------------------------------------- */
/*  Persistencia                                                              */
/* -------------------------------------------------------------------------- */

function readStorage() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(store.storageKey)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.version === STORAGE_VERSION ? parsed : null
  } catch {
    return null
  }
}

function writeStorage(state) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      store.storageKey,
      JSON.stringify({ version: STORAGE_VERSION, items: state.items, draft: state.draft }),
    )
  } catch {
    /* almacenamiento lleno o deshabilitado: la app sigue funcionando en memoria */
  }
}

/* -------------------------------------------------------------------------- */
/*  Hook                                                                      */
/* -------------------------------------------------------------------------- */

export function useCart() {
  const [lastAdded, setLastAdded] = useState(null)

  /* Hidratación perezosa desde localStorage: se aplica una sola vez, antes del
     primer render en cliente, sin efectos de setState. */
  const [state, dispatch] = useReducer(cartReducer, initialState, (base) => {
    const saved = readStorage()
    return saved ? cartReducer(base, { type: 'hydrate', payload: saved }) : base
  })

  useEffect(() => {
    writeStorage(state)
  }, [state])

  const mode = modeById.get(state.draft.mode) || fulfillment.modes[0]

  /* ---------- Totales ---------- */
  const totals = useMemo(() => {
    const subtotal = roundMoney(state.items.reduce((sum, item) => sum + item.lineTotal, 0))
    const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

    let deliveryFee = 0
    if (mode && mode.fee > 0 && subtotal > 0) {
      deliveryFee = mode.freeOver && subtotal >= mode.freeOver ? 0 : mode.fee
    }

    const savings = roundMoney(
      state.items.reduce((sum, item) => {
        const prod = productById.get(item.productId) || {}
        const freeT =
          prod.freeToppings !== undefined
            ? prod.freeToppings
            : modifierConfig.toppings.freeCount || 0
        const freeS =
          prod.freeSyrups !== undefined
            ? prod.freeSyrups
            : modifierConfig.syrups.freeCount || 0
        const toppingSaved = (item.toppingIds || [])
          .slice(0, freeT)
          .reduce((acc, id) => acc + priceOfOption(toppingOptions, id), 0)
        const syrupSaved = (item.syrupIds || [])
          .slice(0, freeS)
          .reduce((acc, id) => acc + priceOfOption(syrupOptions, id), 0)
        return sum + (toppingSaved + syrupSaved) * item.quantity
      }, 0),
    )

    return {
      subtotal,
      itemCount,
      deliveryFee,
      savings,
      total: roundMoney(subtotal + deliveryFee),
      freeDeliveryGap:
        mode?.freeOver && subtotal > 0 ? Math.max(0, roundMoney(mode.freeOver - subtotal)) : 0,
    }
  }, [state.items, mode])

  const quantityOf = useCallback(
    (productId) =>
      state.items.filter((item) => item.productId === productId).reduce((sum, i) => sum + i.quantity, 0),
    [state.items],
  )

  /* ---------- Acciones ---------- */
  const addItem = useCallback((payload) => {
    dispatch({ type: 'add', payload })
    const product = productById.get(payload.productId)
    if (product) setLastAdded({ name: product.name, at: Date.now() })
  }, [])

  const updateQuantity = useCallback((id, delta) => {
    if (delta > 0) dispatch({ type: 'increment', id })
    else dispatch({ type: 'decrement', id })
  }, [])

  const removeItem = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), [])

  const updateDraft = useCallback((patch) => dispatch({ type: 'draft', patch }), [])

  const setMode = useCallback(
    (modeId) => {
      const next = modeById.get(modeId)
      if (!next) return
      const patch = { mode: modeId }
      if (!next.requiresTable) patch.table = ''
      dispatch({ type: 'draft', patch })
    },
    [],
  )

  const resetDraft = useCallback(() => dispatch({ type: 'resetDraft' }), [])

  /* ---------- Validación de la modalidad ---------- */
  const draftErrors = useMemo(() => {
    const errors = {}
    if (!mode) return errors
    if (mode.requiresTable && !state.draft.table) errors.table = 'Elige tu mesa'
    if (mode.requiresName && !state.draft.name.trim()) errors.name = 'Escribe tu nombre'
    if (mode.requiresAddress && !state.draft.address.trim()) errors.address = 'Escribe tu dirección'
    return errors
  }, [mode, state.draft])

  const isDraftValid = Object.keys(draftErrors).length === 0

  /* ---------- Envío ---------- */
  const paymentLabel = paymentById.get(state.draft.payment)?.label || ''

  const buildOrder = useCallback(() => {
    const date = new Date()
    const order = {
      code: 'SH-' + String(Math.floor(1000 + Math.random() * 9000)),
      date,
    }
    const { message, url } = buildOrderLink({
      items: state.items,
      totals,
      draft: { ...state.draft, paymentLabel },
      order,
    })
    return {
      ...order,
      message,
      url,
      items: state.items,
      totals,
      draft: state.draft,
      destination: describeDestination(state.draft),
    }
  }, [state.items, state.draft, totals, paymentLabel])

  return {
    /* estado */
    items: state.items,
    draft: state.draft,
    mode,
    totals,
    draftErrors,
    isDraftValid,
    paymentLabel,
    destination: describeDestination(state.draft),
    lastAdded,
    isEmpty: state.items.length === 0,
    /* consultas */
    quantityOf,
    formatPrice: formatCurrency,
    /* acciones */
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    setMode,
    updateDraft,
    resetDraft,
    buildOrder,
  }
}

export default useCart

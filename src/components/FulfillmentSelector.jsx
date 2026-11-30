import { AnimatePresence, motion } from 'framer-motion'
import { fulfillment, payments } from '../config/store.config.js'
import { formatCurrency } from '../utils/format.js'
import { Icon } from './Icons.jsx'
import '../styles/FulfillmentSelector.css'

const EASE = [0.22, 1, 0.36, 1]

/**
 * FulfillmentSelector — modalidad (mesa / llevar / domicilio), mesa, datos de
 * contacto, dirección y método de pago. Es controlado: no guarda estado propio.
 *
 * Props: draft, errors, mode, setMode, updateDraft, totals
 */
export function FulfillmentSelector({ draft, errors = {}, mode, setMode, updateDraft, totals }) {
  const { fields } = fulfillment
  const showAddress = mode?.requiresAddress
  const showName = mode?.requiresName
  const freeDelivery = showAddress && totals.deliveryFee === 0 && totals.subtotal > 0

  return (
    <section className="fulfillment" aria-labelledby="fulfillment-title">
      <header className="fulfillment__head">
        <h3 id="fulfillment-title" className="fulfillment__title">
          ¿Cómo lo quieres recibir?
        </h3>
        {mode?.etaLabel && (
          <span className="fulfillment__eta">
            <Icon name="clock" size={13} strokeWidth={2.2} />
            {mode.etaLabel}
          </span>
        )}
      </header>

      {/* ---------------------------- Modos ---------------------------- */}
      <div className="fulfillment__modes" role="radiogroup" aria-label="Modalidad de entrega">
        {fulfillment.modes.map((item, index) => {
          const isActive = draft.mode === item.id
          const feeLabel = item.freeOver
            ? `${formatCurrency(item.fee)} · gratis desde ${formatCurrency(item.freeOver)}`
            : item.fee > 0
              ? `Envío ${formatCurrency(item.fee)}`
              : 'Sin costo'

          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className="fulfillment__mode"
              data-active={isActive}
              onClick={() => setMode(item.id)}
              style={{ '--i': index }}
            >
              {isActive && (
                <motion.span
                  className="fulfillment__mode-bg"
                  layoutId="fulfillment-mode-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="fulfillment__mode-icon" aria-hidden="true">
                <Icon name={item.icon} size={20} strokeWidth={1.8} />
              </span>
              <span className="fulfillment__mode-text">
                <span className="fulfillment__mode-label">{item.label}</span>
                <span className="fulfillment__mode-fee">{feeLabel}</span>
              </span>
              <span className="fulfillment__mode-check" aria-hidden="true">
                <Icon name="check" size={12} strokeWidth={3} />
              </span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={draft.mode}
          className="fulfillment__body"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {/* --------------------------- Mesa --------------------------- */}
          {mode?.requiresTable && (
            <div className="fulfillment__block">
              <div className="fulfillment__block-head">
                <span className="fulfillment__block-title">{fulfillment.tables.label}</span>
                {draft.table && <span className="fulfillment__pill">Mesa {draft.table}</span>}
              </div>

              <div className="fulfillment__zones">
                {fulfillment.tables.zones.map((zone) => (
                  <div key={zone.id} className="fulfillment__zone">
                    <span className="fulfillment__zone-label">{zone.label}</span>
                    <div className="fulfillment__tables" role="group" aria-label={zone.label}>
                      {zone.tables.map((table) => (
                        <button
                          key={table}
                          type="button"
                          className="fulfillment__table"
                          aria-pressed={draft.table === table}
                          onClick={() => updateDraft({ table })}
                        >
                          {table}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {errors.table && (
                <p className="field__error" role="alert">
                  {errors.table}
                </p>
              )}
            </div>
          )}

          {/* ------------------------- Para llevar ----------------------- */}
          {draft.mode === 'pickup' && (
            <div className="fulfillment__block">
              <span className="fulfillment__block-title">¿A qué hora lo recoges?</span>
              <div className="fulfillment__chips">
                {fulfillment.pickupSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className="chip"
                    aria-pressed={draft.pickupSlot === slot}
                    onClick={() => updateDraft({ pickupSlot: slot })}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <p className="fulfillment__note">
                <Icon name="bag" size={14} strokeWidth={2} />
                Te confirmamos por WhatsApp cuando esté listo.
              </p>
            </div>
          )}

          {/* -------------------------- Domicilio ----------------------- */}
          {showAddress && (
            <div className="fulfillment__block">
              <div className="fulfillment__fields">
                <label className={`field ${errors.address ? 'is-invalid' : ''}`} data-invalid={Boolean(errors.address)}>
                  <span className="field__label">{fields.address.label}</span>
                  <input
                    type="text"
                    autoComplete="street-address"
                    placeholder={fields.address.placeholder}
                    value={draft.address}
                    onChange={(event) => updateDraft({ address: event.target.value })}
                  />
                  {errors.address && <span className="field__error">{errors.address}</span>}
                </label>

                <label className="field">
                  <span className="field__label">{fields.neighborhood.label}</span>
                  <input
                    type="text"
                    placeholder={fields.neighborhood.placeholder}
                    value={draft.neighborhood}
                    onChange={(event) => updateDraft({ neighborhood: event.target.value })}
                  />
                </label>
              </div>

              <div className="fulfillment__delivery-state" data-free={freeDelivery}>
                <span className="fulfillment__delivery-icon" aria-hidden="true">
                  <Icon name={freeDelivery ? 'sparkle' : 'scooter'} size={16} strokeWidth={2} />
                </span>
                <div className="fulfillment__delivery-text">
                  {freeDelivery ? (
                    <strong>¡Envío gratis desbloqueado!</strong>
                  ) : totals.freeDeliveryGap > 0 ? (
                    <span>
                      Te faltan <strong>{formatCurrency(totals.freeDeliveryGap)}</strong> para envío gratis
                    </span>
                  ) : (
                    <span>{mode.coverageNote}</span>
                  )}
                </div>
              </div>

              {totals.freeDeliveryGap > 0 && mode.freeOver > 0 && (
                <div className="fulfillment__progress" aria-hidden="true">
                  <span
                    className="fulfillment__progress-bar"
                    style={{
                      width: `${Math.min(100, (totals.subtotal / mode.freeOver) * 100)}%`,
                    }}
                  />
                </div>
              )}
            </div>
          )}

          {/* ----------------------- Datos de contacto ------------------- */}
          {showName && (
            <div className="fulfillment__fields">
              <label className={`field ${errors.name ? 'is-invalid' : ''}`} data-invalid={Boolean(errors.name)}>
                <span className="field__label">{fields.name.label}</span>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder={fields.name.placeholder}
                  value={draft.name}
                  onChange={(event) => updateDraft({ name: event.target.value })}
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </label>

              <label className="field">
                <span className="field__label">
                  {fields.phone.label}
                  <span className="field__hint">Opcional</span>
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={fields.phone.placeholder}
                  value={draft.phone}
                  onChange={(event) => updateDraft({ phone: event.target.value })}
                />
              </label>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ----------------------------- Pago ----------------------------- */}
      <div className="fulfillment__block fulfillment__block--pay">
        <div className="fulfillment__block-head">
          <span className="fulfillment__block-title">{payments.label}</span>
          <span className="fulfillment__pay-note">{payments.note}</span>
        </div>
        <div className="fulfillment__payments" role="radiogroup" aria-label="Método de pago">
          {payments.methods.map((method) => (
            <button
              key={method.id}
              type="button"
              role="radio"
              aria-checked={draft.payment === method.id}
              className="fulfillment__payment"
              data-active={draft.payment === method.id}
              onClick={() => updateDraft({ payment: method.id })}
            >
              <span className="fulfillment__payment-icon" aria-hidden="true">
                <Icon name={method.icon} size={18} strokeWidth={1.9} />
              </span>
              <span className="fulfillment__payment-text">
                <span className="fulfillment__payment-label">{method.label}</span>
                <span className="fulfillment__payment-hint">{method.hint}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ---------------------------- Notas ---------------------------- */}
      {/* Sección desactivada: las notas generales del pedido quedan fuera del
          carrito. El texto que escriba el cliente va por producto en ItemSheet.
          Para reactivarla basta con quitar este comentario y el cierre de abajo.
      <label className="field fulfillment__notes">
        <span className="field__label">{fields.notes.label}</span>
        <textarea
          rows={2}
          maxLength={160}
          placeholder={fields.notes.placeholder}
          value={draft.orderNotes}
          onChange={(event) => updateDraft({ orderNotes: event.target.value })}
        />
      </label>
      */}
    </section>
  )
}

export default FulfillmentSelector

import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import styles from './CartPage.module.css'

export default function CartPage() {
  const { tableId } = useParams()
  const navigate = useNavigate()
  const { state, dispatch, t } = useApp()

  const table = state.tables.find(tb => tb.id === parseInt(tableId))
  const tableNumber = table?.number || tableId
  const cart = state.cart
  const subtotal = cart.reduce((s, i) => s + i.effectivePrice * i.qty, 0)
  const gst = Math.round(subtotal * 0.05)
  const grandTotal = subtotal + gst

  if (!cart.length) return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>🛒</div>
      <h2>{t('emptyCart')}</h2>
      <p>{t('addItems')}</p>
      <button className={styles.browseBtn} onClick={() => navigate(`/menu/table/${tableId}`)}>
        {t('browseMenu')}
      </button>
    </div>
  )

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>←</button>
        <div className={styles.title}>
          <h1>{t('yourCart')}</h1>
          <span className={styles.tableBadge}>{t('table')} {tableNumber}</span>
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.itemsList}>
          {cart.map((item, idx) => (
            <div key={`${item.cartKey||item.id}-${idx}`} className={styles.cartItem} style={{ animationDelay: `${idx*0.05}s` }}>
              <div className={styles.itemImg}>
                <img src={item.image} alt={item.name} onError={e => e.target.style.display='none'} />
              </div>
              <div className={styles.itemInfo}>
                <p className={styles.itemName}>
                  {item.name}
                  {item.selectedSize && <span className={styles.sizeTag}> · {item.selectedSize.label}</span>}
                </p>
                <p className={styles.itemPrice}>₹{item.effectivePrice} {t('each')}</p>
              </div>
              <div className={styles.qtyControl}>
                <button className={styles.qtyBtn}
                  onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.cartKey || item.id })}>−</button>
                <span className={styles.qty}>{item.qty}</span>
                <button className={styles.qtyBtn}
                  onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}>+</button>
              </div>
              <div className={styles.itemTotal}>₹{item.effectivePrice * item.qty}</div>
            </div>
          ))}
        </div>

        <div className={styles.bill}>
          <h3 className={styles.billTitle}>{t('billSummary')}</h3>
          <div className={styles.billRow}><span>{t('subtotal')}</span><span>₹{subtotal}</span></div>
          <div className={styles.billRow}><span>{t('gst')}</span><span>₹{gst}</span></div>
          <div className={`${styles.billRow} ${styles.billTotal}`}>
            <span>{t('total')}</span><span>₹{grandTotal}</span>
          </div>
        </div>

        <div className={styles.instructions}>
          <label>{t('specialInstructions')}</label>
          <textarea placeholder={t('specialPlaceholder')} rows={2} />
        </div>
      </div>

      <div className={styles.cta}>
        <div className={styles.ctaInfo}>
          <span className={styles.ctaItems}>{cart.length} {t('items')}</span>
          <span className={styles.ctaTotal}>₹{grandTotal}</span>
        </div>
        <button className={styles.placeBtn} onClick={() => navigate(`/menu/voice/${tableId}`)}>
          {t('placeOrder')}
        </button>
      </div>
    </div>
  )
}

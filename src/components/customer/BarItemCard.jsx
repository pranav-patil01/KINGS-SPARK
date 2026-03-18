import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import styles from './BarItemCard.module.css'

export default function BarItemCard({ item }) {
  const { state, dispatch, t } = useApp()
  const [imgErr, setImgErr] = useState(false)
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0)

  const isSpirit = item.sizeType === 'spirits' || item.sizeType === 'beer'
  const sizes = item.sizes || []
  const selectedSize = sizes[selectedSizeIdx] || null

  const effectivePrice = selectedSize ? selectedSize.price : (item.price || item.basePrice || 0)
  const cartKey = selectedSize ? `${item.id}-${selectedSize.ml}` : item.id
  const cartItem = state.cart.find(i => (i.cartKey || i.id) === cartKey)
  const qty = cartItem?.qty || 0

  const add = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        ...item,
        cartKey,
        effectivePrice,
        selectedSize: selectedSize ? { label: selectedSize.label, ml: selectedSize.ml } : null,
      }
    })
  }
  const remove = () => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: cartKey })
  }

  return (
    <div className={`${styles.card} ${qty > 0 ? styles.inCart : ''}`}>
      <div className={styles.imgWrap}>
        {!imgErr
          ? <img src={item.image} alt={item.name} onError={() => setImgErr(true)} loading="lazy" />
          : <div className={styles.imgFallback}>🍺</div>
        }
        {item.popular && <div className={styles.popularBadge}>⭐</div>}
      </div>

      <div className={styles.body}>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.desc}>{item.description}</p>

        {/* Size selector for spirits/beer */}
        {isSpirit && sizes.length > 0 && (
          <div className={styles.sizeSelector}>
            {sizes.map((sz, idx) => (
              <button
                key={sz.ml}
                className={`${styles.sizeBtn} ${selectedSizeIdx === idx ? styles.sizeBtnActive : ''}`}
                onClick={() => setSelectedSizeIdx(idx)}
              >
                <span className={styles.sizeMl}>{sz.label}</span>
                <span className={styles.sizePrc}>₹{sz.price}</span>
              </button>
            ))}
          </div>
        )}

        <div className={styles.footer}>
          <span className={styles.price}>
            ₹{effectivePrice}
            {selectedSize && <span className={styles.sizeIndicator}> / {selectedSize.label}</span>}
          </span>
          {qty === 0
            ? <button className={styles.addBtn} onClick={add}>+ Add</button>
            : <div className={styles.qtyControl}>
                <button className={styles.qtyBtn} onClick={remove}>−</button>
                <span className={styles.qtyNum}>{qty}</span>
                <button className={styles.qtyBtn} onClick={add}>+</button>
              </div>
          }
        </div>
      </div>
    </div>
  )
}

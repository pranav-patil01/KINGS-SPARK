import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { BAR_CATEGORIES } from '../../data/menuData'
import CartBar from '../../components/customer/CartBar'
import BarItemCard from '../../components/customer/BarItemCard'
import styles from './BarPage.module.css'

export default function BarPage() {
  const { tableId } = useParams()
  const navigate = useNavigate()
  const { state, t } = useApp()
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = state.barItems.filter(item => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory
    return matchCat && item.available
  })

  const grouped = BAR_CATEGORIES.map(cat => ({
    ...cat, items: filtered.filter(i => i.category === cat.id)
  })).filter(cat => cat.items.length > 0)

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = state.cart.reduce((s, i) => s + i.effectivePrice * i.qty, 0)

  const tableNum = state.tables.find(tb => tb.id === parseInt(tableId))?.number || tableId

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <button className={styles.backBtn} onClick={() => navigate(`/menu/table/${tableId}`)}>←</button>
          <div className={styles.headerTitle}>
            <span className={styles.barName}>🍺 {t('barMenu')}</span>
            <span className={styles.tableBadge}>{t('table')} {tableNum}</span>
          </div>
          {cartCount > 0 && (
            <button className={styles.cartBtn} onClick={() => navigate(`/menu/cart/${tableId}`)}>
              🛒 <span className={styles.cartBadge}>{cartCount}</span>
            </button>
          )}
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeCategory === 'all' ? styles.tabActive : ''}`}
            onClick={() => setActiveCategory('all')}
          >{t('all')}</button>
          {BAR_CATEGORIES.map(cat => {
            const has = state.barItems.some(i => i.category === cat.id && i.available)
            if (!has) return null
            return (
              <button
                key={cat.id}
                className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >{cat.emoji} {cat.name}</button>
            )
          })}
        </div>
      </header>

      {/* Size guide strip */}
      <div className={styles.sizeGuide}>
        <span className={styles.sizeGuideIcon}>📏</span>
        <span>{t('selectSize')}: </span>
        <span className={styles.sizePill}>30ml</span>
        <span className={styles.sizePill}>60ml</span>
        <span className={styles.sizePill}>90ml</span>
        <span className={styles.sizePill}>{t('fullBottle')}</span>
      </div>

      <main className={styles.main}>
        {grouped.length === 0 ? (
          <div className={styles.empty}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🍺</div>
            <p>{t('noItems')}</p>
          </div>
        ) : grouped.map((cat, idx) => (
          <section key={cat.id} className={styles.section} style={{ animationDelay: `${idx * 0.06}s` }}>
            <div className={styles.sectionHeader}>
              <span>{cat.emoji}</span>
              <h2 className={styles.sectionTitle}>{cat.name}</h2>
              <div className={styles.sectionLine} />
            </div>
            <div className={styles.grid}>
              {cat.items.map(item => <BarItemCard key={item.id} item={item} />)}
            </div>
          </section>
        ))}
      </main>

      {cartCount > 0 && <CartBar count={cartCount} total={cartTotal} tableId={tableId} />}
    </div>
  )
}

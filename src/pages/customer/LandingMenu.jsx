import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { CATEGORIES, initialMenuData } from '../../data/menuData'
import { LANG_LABELS, THEME_LABELS } from '../../data/i18n'
import styles from './LandingMenu.module.css'

export default function LandingMenu() {
  const navigate = useNavigate()
  const { state, dispatch, t } = useApp()
  const [showTableModal, setShowTableModal] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')

  const allItems = state.menuItems.filter(i => i.available)
  const displayed = activeCategory === 'all'
    ? allItems.slice(0, 12)
    : allItems.filter(i => i.category === activeCategory).slice(0, 8)

  const handleStartOrdering = () => setShowTableModal(true)

  const handleTableSelect = (table) => {
    if (table.status === 'occupied') return
    dispatch({ type: 'SET_TABLE', payload: table })
    navigate(`/menu/table/${table.id}`)
  }

  return (
    <div className={styles.page}>
      {/* BG */}
      <div className={styles.bg} />
      <div className={styles.grid} />

      {/* TOP BAR */}
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⚡</span>
          <div>
            <div className={styles.brandName}>Kings <span>Spark ⚡</span></div>
            <div className={styles.brandSub}>{t('tagline')}</div>
          </div>
        </div>
        <div className={styles.topActions}>
          <button className={styles.settingsBtn} onClick={() => setShowSettings(s => !s)}>⚙️</button>
          <button className={styles.adminBtn} onClick={() => navigate('/admin')}>
            <span>Admin</span>
          </button>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className={styles.settingsPanel}>
          <div className={styles.settingsSection}>
            <div className={styles.settingsLabel}>🌐 Language</div>
            <div className={styles.settingsBtns}>
              {Object.entries(LANG_LABELS).map(([code, label]) => (
                <button
                  key={code}
                  className={`${styles.settingsOpt} ${state.lang === code ? styles.settingsOptActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_LANG', payload: code })}
                >{label}</button>
              ))}
            </div>
          </div>
          <div className={styles.settingsSection}>
            <div className={styles.settingsLabel}>🎨 Theme</div>
            <div className={styles.settingsBtns}>
              {Object.entries(THEME_LABELS).map(([key, val]) => (
                <button
                  key={key}
                  className={`${styles.settingsOpt} ${state.theme === key ? styles.settingsOptActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_THEME', payload: key })}
                >{val.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Kings <span className={styles.heroSpark}>Spark</span> ⚡</h1>
        <p className={styles.heroSub}>{t('tagline')}</p>
        <button className={styles.heroBtn} onClick={handleStartOrdering}>
          🍽️ {t('customerMenu')}
          <span className={styles.heroBtnArrow}>→</span>
        </button>
        <div className={styles.heroStats}>
          <div className={styles.heroStat}><span>{state.menuItems.filter(i=>i.available).length}</span> Dishes</div>
          <div className={styles.heroStatDiv} />
          <div className={styles.heroStat}><span>{CATEGORIES.length + 7}</span> Categories</div>
          <div className={styles.heroStatDiv} />
          <div className={styles.heroStat}><span>{state.tables.filter(t=>t.status==='available').length}</span> {t('available')}</div>
        </div>
      </section>

      {/* MENU PREVIEW */}
      <section className={styles.preview}>
        <div className={styles.previewHeader}>
          <h2 className={styles.previewTitle}>🍴 Today's Menu</h2>
          <button className={styles.previewCta} onClick={handleStartOrdering}>See Full Menu →</button>
        </div>

        {/* Category tabs */}
        <div className={styles.previewTabs}>
          <button
            className={`${styles.previewTab} ${activeCategory==='all' ? styles.previewTabActive : ''}`}
            onClick={() => setActiveCategory('all')}
          >{t('all')}</button>
          {CATEGORIES.slice(0, 6).map(cat => {
            const has = allItems.some(i => i.category === cat.id)
            if (!has) return null
            return (
              <button
                key={cat.id}
                className={`${styles.previewTab} ${activeCategory===cat.id ? styles.previewTabActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >{cat.emoji} {cat.name}</button>
            )
          })}
        </div>

        <div className={styles.previewGrid}>
          {displayed.map((item, idx) => (
            <div key={item.id} className={styles.previewCard} style={{ animationDelay: `${idx*0.04}s` }}>
              <div className={styles.previewImg}>
                <img src={item.image} alt={item.name} loading="lazy"
                  onError={e => e.target.style.display='none'} />
                {item.popular && <span className={styles.previewPopular}>⭐</span>}
              </div>
              <div className={styles.previewInfo}>
                <p className={styles.previewName}>{item.name}</p>
                <p className={styles.previewPrice}>₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAR TEASER */}
      <section className={styles.barTeaser} onClick={() => { handleStartOrdering() }}>
        <div className={styles.barTeaserContent}>
          <span className={styles.barTeaserIcon}>🍺</span>
          <div>
            <div className={styles.barTeaserTitle}>{t('barMenu')}</div>
            <div className={styles.barTeaserSub}>{t('barTagline')}</div>
          </div>
        </div>
        <span className={styles.barTeaserArrow}>→</span>
      </section>

      {/* TABLE MODAL */}
      {showTableModal && (
        <div className={styles.modalOverlay} onClick={() => setShowTableModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>{t('selectTable')}</h2>
              <button className={styles.modalClose} onClick={() => setShowTableModal(false)}>✕</button>
            </div>
            <div className={styles.tableGrid}>
              {state.tables.map(table => (
                <button
                  key={table.id}
                  className={`${styles.tableBtn} ${styles[table.status]}`}
                  onClick={() => handleTableSelect(table)}
                  disabled={table.status === 'occupied'}
                >
                  <span className={styles.tableNum}>{table.number}</span>
                  <span className={styles.tableLabel}>{t(table.status)}</span>
                  <div className={`${styles.tableDot} ${styles[`dot_${table.status}`]}`} />
                </button>
              ))}
            </div>
            <div className={styles.tableLegend}>
              <span><span className={`${styles.lgDot} ${styles.dot_available}`} />{t('available')}</span>
              <span><span className={`${styles.lgDot} ${styles.dot_occupied}`} />{t('occupied')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

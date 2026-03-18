import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { LANG_LABELS, THEME_LABELS } from '../../data/i18n'
import styles from './AdminLayout.module.css'

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const navigate = useNavigate()
  const { state, dispatch, t } = useApp()

  const pendingCount = state.orders.filter(o => o.status === 'pending').length

  const NAV_ITEMS = [
    { to: '/admin',         label: t('dashboard'),   icon: '📊', exact: true },
    { to: '/admin/orders',  label: t('liveOrders'),  icon: '🔔' },
    { to: '/admin/tables',  label: t('tables'),      icon: '🪑' },
    { to: '/admin/menu',    label: t('menu'),         icon: '🍽️' },
    { to: '/admin/history', label: t('history'),     icon: '📜' },
  ]

  return (
    <div className={styles.layout}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⚡</span>
            <span className={styles.logoText}>Kings <span>Spark</span></span>
          </div>
          <div className={styles.adminBadge}>{t('adminPanel')}</div>
        </div>

        <nav className={styles.nav}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navActive : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
              {item.icon === '🔔' && pendingCount > 0 && (
                <span className={styles.navBadge}>{pendingCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Settings in sidebar */}
        <div className={styles.sidebarSettings}>
          <div className={styles.settingsGroup}>
            <p className={styles.settingsGroupLabel}>🌐 Language</p>
            <div className={styles.settingsBtns}>
              {Object.entries(LANG_LABELS).map(([code, label]) => (
                <button
                  key={code}
                  className={`${styles.settingsBtn} ${state.lang === code ? styles.settingsBtnActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_LANG', payload: code })}
                >{label}</button>
              ))}
            </div>
          </div>
          <div className={styles.settingsGroup}>
            <p className={styles.settingsGroupLabel}>🎨 Theme</p>
            <div className={styles.settingsBtns}>
              {Object.entries(THEME_LABELS).map(([key, val]) => (
                <button
                  key={key}
                  className={`${styles.settingsBtn} ${state.theme === key ? styles.settingsBtnActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_THEME', payload: key })}
                >{val.emoji}</button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sidebarFooter}>
          <button className={styles.exitBtn} onClick={() => navigate('/')}>
            {t('backToMenu')}
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.menuToggle} onClick={() => setSidebarOpen(v => !v)}>☰</button>
          <div className={styles.topbarTitle}>Admin</div>
          <div className={styles.topbarRight}>
            {pendingCount > 0 && (
              <div className={styles.alertBell}
                onClick={() => { navigate('/admin/orders'); dispatch({ type: 'MARK_ADMIN_READ' }) }}>
                🔔 <span className={styles.bellBadge}>{pendingCount}</span>
              </div>
            )}
            <div className={styles.adminAvatar}>A</div>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}

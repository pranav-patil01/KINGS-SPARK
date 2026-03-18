import React, { createContext, useContext, useReducer, useCallback, useRef } from 'react'
import { initialMenuData, initialBarData } from '../data/menuData'
import { TRANSLATIONS } from '../data/i18n'
import toast from 'react-hot-toast'

const AppContext = createContext(null)

const initialState = {
  menuItems: initialMenuData,
  barItems:  initialBarData,
  cart: [],
  orders: [],
  tables: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1, number: i + 1,
    status: 'available', currentOrderId: null,
  })),
  customerNotifications: {},
  currentTable: null,
  adminUnread: 0,
  lang: localStorage.getItem('lang') || 'en',
  theme: localStorage.getItem('theme') || 'kings-spark',
}

function reducer(state, action) {
  switch (action.type) {

    case 'SET_LANG':
      localStorage.setItem('lang', action.payload)
      return { ...state, lang: action.payload }

    case 'SET_THEME':
      localStorage.setItem('theme', action.payload)
      return { ...state, theme: action.payload }

    case 'SET_TABLE':
      return { ...state, currentTable: action.payload }

    case 'ADD_TO_CART': {
      const item = action.payload // { ...menuItem, selectedSize?, cartKey }
      const key = item.cartKey || item.id
      const existing = state.cart.find(i => (i.cartKey || i.id) === key)
      if (existing) {
        return { ...state, cart: state.cart.map(i => (i.cartKey||i.id) === key ? { ...i, qty: i.qty + 1 } : i) }
      }
      return { ...state, cart: [...state.cart, { ...item, qty: 1 }] }
    }

    case 'REMOVE_FROM_CART': {
      const key = action.payload
      const existing = state.cart.find(i => (i.cartKey||i.id) === key)
      if (!existing) return state
      if (existing.qty === 1) return { ...state, cart: state.cart.filter(i => (i.cartKey||i.id) !== key) }
      return { ...state, cart: state.cart.map(i => (i.cartKey||i.id) === key ? { ...i, qty: i.qty - 1 } : i) }
    }

    case 'CLEAR_CART':
      return { ...state, cart: [] }

    case 'PLACE_ORDER': {
      const order = action.payload
      const updatedTables = state.tables.map(t =>
        t.id === order.tableId ? { ...t, status: 'occupied', currentOrderId: order.id } : t
      )
      return {
        ...state,
        orders: [order, ...state.orders],
        cart: [],
        tables: updatedTables,
        adminUnread: state.adminUnread + 1,
      }
    }

    case 'UPDATE_ORDER_STATUS': {
      const { orderId, status, tableId } = action.payload
      const updatedOrders = state.orders.map(o =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      )
      let updatedTables = state.tables
      if (status === 'served') {
        updatedTables = state.tables.map(t =>
          t.id === tableId ? { ...t, status: 'available', currentOrderId: null } : t
        )
      }
      const msgMap = {
        preparing: '👨‍🍳 Your order is being prepared!',
        ready:     '✅ Your order is ready! Serving shortly.',
        served:    '🍽️ Your food has been served. Enjoy!',
      }
      const notification = {
        id: Date.now(), status,
        message: msgMap[status] || '',
        timestamp: new Date().toISOString(),
      }
      return {
        ...state,
        orders: updatedOrders,
        tables: updatedTables,
        customerNotifications: {
          ...state.customerNotifications,
          [tableId]: [notification, ...(state.customerNotifications[tableId] || []).slice(0, 9)],
        },
      }
    }

    case 'MARK_ADMIN_READ':
      return { ...state, adminUnread: 0 }

    case 'ADD_MENU_ITEM':
      return { ...state, menuItems: [...state.menuItems, action.payload] }
    case 'UPDATE_MENU_ITEM':
      return { ...state, menuItems: state.menuItems.map(m => m.id === action.payload.id ? action.payload : m) }
    case 'DELETE_MENU_ITEM':
      return { ...state, menuItems: state.menuItems.filter(m => m.id !== action.payload) }
    case 'TOGGLE_ITEM_AVAILABILITY':
      return { ...state, menuItems: state.menuItems.map(m => m.id === action.payload ? { ...m, available: !m.available } : m) }

    case 'ADD_BAR_ITEM':
      return { ...state, barItems: [...state.barItems, action.payload] }
    case 'UPDATE_BAR_ITEM':
      return { ...state, barItems: state.barItems.map(m => m.id === action.payload.id ? action.payload : m) }
    case 'DELETE_BAR_ITEM':
      return { ...state, barItems: state.barItems.filter(m => m.id !== action.payload) }
    case 'TOGGLE_BAR_AVAILABILITY':
      return { ...state, barItems: state.barItems.map(m => m.id === action.payload ? { ...m, available: !m.available } : m) }

    case 'UPDATE_TABLE_STATUS':
      return { ...state, tables: state.tables.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t) }

    case 'DISMISS_NOTIFICATION': {
      const { tableId, notifId } = action.payload
      return {
        ...state,
        customerNotifications: {
          ...state.customerNotifications,
          [tableId]: (state.customerNotifications[tableId] || []).filter(n => n.id !== notifId),
        }
      }
    }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const orderIdRef = useRef(1000)

  const t = (key) => {
    const tr = TRANSLATIONS[state.lang] || TRANSLATIONS.en
    return tr[key] || TRANSLATIONS.en[key] || key
  }

  const placeOrder = useCallback((tableId, tableNumber) => {
    if (!state.cart.length) return null
    const orderId = `ORD-${++orderIdRef.current}`
    const order = {
      id: orderId, tableId, tableNumber,
      items: state.cart.map(i => ({ ...i })),
      total: state.cart.reduce((s, i) => s + i.effectivePrice * i.qty, 0),
      status: 'pending',
      placedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    dispatch({ type: 'PLACE_ORDER', payload: order })
    return orderId
  }, [state.cart])

  const updateOrderStatus = useCallback((orderId, status, tableId) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status, tableId } })
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch, placeOrder, updateOrderStatus, t }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}

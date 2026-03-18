import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MenuPage from './MenuPage'
import BarPage from './BarPage'
import CartPage from './CartPage'
import VoiceConfirm from './VoiceConfirm'
import OrderStatus from './OrderStatus'

export default function CustomerApp() {
  return (
    <Routes>
      <Route path="/table/:tableId"        element={<MenuPage />} />
      <Route path="/bar/:tableId"          element={<BarPage />} />
      <Route path="/cart/:tableId"         element={<CartPage />} />
      <Route path="/voice/:tableId"        element={<VoiceConfirm />} />
      <Route path="/order/:orderId/:tableId" element={<OrderStatus />} />
    </Routes>
  )
}

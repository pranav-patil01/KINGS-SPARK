import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import CustomerApp from './pages/customer/CustomerApp'
import AdminApp from './pages/admin/AdminApp'
import LandingMenu from './pages/customer/LandingMenu'

function ThemedApp() {
  const { state } = useApp()
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  return (
    <Routes>
      <Route path="/"         element={<LandingMenu />} />
      <Route path="/menu/*"   element={<CustomerApp />} />
      <Route path="/admin/*"  element={<AdminApp />} />
      <Route path="*"         element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <ThemedApp />
    </AppProvider>
  )
}

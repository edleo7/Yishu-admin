import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@arco-design/web-react'
import MainLayout from './components/layout/MainLayout'
import Login from './pages/Login'
import Dashboard from './pages/dashboard'
import UserManagement from './pages/user'
import DataManagement from './pages/data'
import FormCollection from './pages/form'
import SystemMonitor from './pages/monitor'
import Maintenance from './pages/maintenance'
import { useAuthStore } from './stores/authStore'

const { Content } = Layout

function App() {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user/*" element={<UserManagement />} />
        <Route path="/data/*" element={<DataManagement />} />
        <Route path="/form/*" element={<FormCollection />} />
        <Route path="/monitor/*" element={<SystemMonitor />} />
        <Route path="/maintenance/*" element={<Maintenance />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </MainLayout>
  )
}

export default App

import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MaintenanceBackup from './MaintenanceBackup'
import MaintenanceCache from './MaintenanceCache'
import MaintenanceCleanup from './MaintenanceCleanup'
import MaintenanceSettings from './MaintenanceSettings'

const Maintenance: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/maintenance/backup" replace />} />
      <Route path="/backup" element={<MaintenanceBackup />} />
      <Route path="/cache" element={<MaintenanceCache />} />
      <Route path="/cleanup" element={<MaintenanceCleanup />} />
      <Route path="/settings" element={<MaintenanceSettings />} />
    </Routes>
  )
}

export default Maintenance

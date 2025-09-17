import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MonitorOverview from './MonitorOverview'
import MonitorMetrics from './MonitorMetrics'
import MonitorLogs from './MonitorLogs'
import MonitorAlerts from './MonitorAlerts'

const SystemMonitor: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/monitor/overview" replace />} />
      <Route path="/overview" element={<MonitorOverview />} />
      <Route path="/metrics" element={<MonitorMetrics />} />
      <Route path="/logs" element={<MonitorLogs />} />
      <Route path="/alerts" element={<MonitorAlerts />} />
    </Routes>
  )
}

export default SystemMonitor

import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DataTables from './DataTables'
import DataRecords from './DataRecords'
import DataImport from './DataImport'
import DataExport from './DataExport'

const DataManagement: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/data/tables" replace />} />
      <Route path="/tables" element={<DataTables />} />
      <Route path="/records" element={<DataRecords />} />
      <Route path="/import" element={<DataImport />} />
      <Route path="/export" element={<DataExport />} />
    </Routes>
  )
}

export default DataManagement

import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import FormTemplates from './FormTemplates'
import FormSubmissions from './FormSubmissions'
import FormAnalytics from './FormAnalytics'

const FormCollection: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/form/templates" replace />} />
      <Route path="/templates" element={<FormTemplates />} />
      <Route path="/submissions" element={<FormSubmissions />} />
      <Route path="/analytics" element={<FormAnalytics />} />
    </Routes>
  )
}

export default FormCollection

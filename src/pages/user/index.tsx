import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import UserList from './UserList'
import UserRoles from './UserRoles'
import UserPermissions from './UserPermissions'

const UserManagement: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/user/list" replace />} />
      <Route path="/list" element={<UserList />} />
      <Route path="/roles" element={<UserRoles />} />
      <Route path="/permissions" element={<UserPermissions />} />
    </Routes>
  )
}

export default UserManagement

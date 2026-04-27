import Dashboard from '@/components/Dashboard'
import ProtectedRoute from '@/components/ProtectedRoute'
import React from 'react'

function DashboardPage() {
  return (
    <ProtectedRoute>
        <Dashboard />
    </ProtectedRoute>
    
  )
}

export default DashboardPage
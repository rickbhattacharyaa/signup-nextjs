import React from 'react'
import Login from '@/components/Login'
import PublicRoute from '@/components/PublicRoute'
function LoginPage() {
  return (
  <div className='bg-gray-400'>
    <PublicRoute>
      <Login />
    </PublicRoute>
    
  </div>
    
  )
}

export default LoginPage
import React from 'react'
import Register from '@/components/Register'
import PublicRoute from '@/components/PublicRoute'
function RegisterPage() {
  console.log("this is server component")
  return (
    <div className='bg-gray-400'>
      <PublicRoute>
        <Register />
      </PublicRoute>
      
    </div>
  )
}

export default RegisterPage
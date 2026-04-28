"use client"
import React from 'react'
import { useParams } from 'next/navigation'
function page() {
    const params =useParams()
  return (
    <div>Showing details of course <span className='font-bold underline'>{params.id}</span></div>
  )
}

export default page
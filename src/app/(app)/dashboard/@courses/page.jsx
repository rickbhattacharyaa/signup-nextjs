import React from 'react'
import Link from 'next/link'
function page() {
  return (
    <div className="p-4 bg-gray-100 rounded font-medium">
        <Link href="/dashboard/list">
        Courses List
      </Link>
          
        </div>
  )
}

export default page
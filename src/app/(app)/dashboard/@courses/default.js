import Link from 'next/link'
import React from 'react'

function Page() {
  return (
    <div className="p-4 bg-gray-100 rounded font-medium">
        <Link href="/dashboard/list">
        Courses List
      </Link>
          
        </div>
  )
}

export default Page
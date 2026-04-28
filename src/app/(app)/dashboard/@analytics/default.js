import Link from 'next/link'
import React from 'react'
Link
function Page() {
  return (
     <div className="p-4 bg-gray-100 rounded font-medium">
         <Link href="/dashboard/view">
        Analytics Views
      </Link>
         
        </div>
  )
}

export default Page
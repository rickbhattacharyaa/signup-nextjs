import React from 'react'
import Link from 'next/link'
import  {getCourses}  from '@/actions/course.js'
 async function Mycourses() {
  const courses = await getCourses()
  return (
    <div className='flex justify-center items-center h-screen'>
      <div>
        <div className='font-bold underline mb-2'>My Courses</div>
        
        <ol className='flex flex-col list-decimal list-inside'>
          <li className='font-medium'><Link href={"/mycourses/dsa"}>Data Structure and Algorithm</Link></li>
          <li className='font-medium'><Link href={"/mycourses/python"}>Python Programming</Link></li>
          <li className='font-medium'><Link href={"/mycourses/web-dev"}>Web Development</Link></li>
          {
            courses.map((course)=>(
              <li className='font-medium' key={course.courseName}>
                <Link href={`/mycourses/${course.courseName}`}>
                {course.courseName}
                </Link>
              </li>
            ))
          }
        </ol>
      </div>
    </div>
  )
}

export default Mycourses

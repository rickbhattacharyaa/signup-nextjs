import createCourse from "@/actions/course"

function page() {

 return (
    <>
    <div className='flex justify-center items-center h-screen '>
        <form 
            action={createCourse}
            className="border rounded-2xl p-10 w-100 bg-blue-200 flex flex-col">

        <label htmlFor="courseName"  className="text-sm font-semibold mt-2">Course Name</label>
        <input 
        id='courseName'
        name='courseName'
        type="text"
        
        placeholder='Enter your Email'
        
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />
        {/* {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>} */}

         <label htmlFor="courseDescription" className="text-sm font-semibold mt-2">Course Description</label>
        <input 
        id='courseDescription'
        name='courseDescription'
        type="text"
        
        placeholder='Enter your password'
      
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />
        {/* {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>} */}
        
        <label htmlFor="courseTeacher" className="text-sm font-semibold mt-2">Course Teacher Name</label>
        <input 
        id='courseTeacher'
        name='courseTeacher'
        type="text"
        
        placeholder='Enter your password'
      
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />

          <label htmlFor="price" className="text-sm font-semibold mt-2">Price</label>
        <input 
        id='price'
        name='price'
        type="text"
        
        placeholder='Enter your password'
      
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />

        <div className="flex justify-center mt-6">
             <button
               type="submit"
               className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition">
                Create
             </button>
        </div>
            
            </form>    
    </div>
    
    </>
    
  )
}

export default page
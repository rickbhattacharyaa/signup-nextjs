"use client"
import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import * as z from 'zod'
function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("")
    const [errors, setErrors] = useState({})
    const roles = ["Teacher", "Student"]
    
    const formSchema = z.object({
        name : z.string().min(2,"Minimum length must be 2").max(20,"Maximum length must be 20"),
        email : z.email("Invalid email"),
        password : z.string().min(8, "Minimum length must be 8").max(15, "maximum length must be 15").regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .regex(/[!@#$%^&*]/, "Must contain at least one special character")
    })
    const router =useRouter()
        
    const handelRegister = (e) => {
        e.preventDefault()
        
        const newUser={
            name,
            email,
            password,
            role
        }

        const result = formSchema.safeParse(newUser)

        if(!result.success){
            const fieldErrors= {};
            result.error.issues.forEach((err) => {
            const field = err.path[0];   
            fieldErrors[field] = err.message;
        });

        setErrors(fieldErrors);
        return;
        }
        
        setErrors({})

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const isUserExists = users.some(
            (user)=> user.email.toLowerCase() === email.toLowerCase()
        )

        if( isUserExists){
            setErrors({email: "Email is already exists"})
            return;
        }
        
        users.push(newUser)

        localStorage.setItem("users", JSON.stringify(users))
        
        alert("Successfully Register")
        
        router.push("/login")
        setName("");
        setEmail("");
        setPassword("");
        
    }

  return (
    <>
    <div className='flex justify-center items-center h-screen '>
        <form 
            onSubmit={handelRegister}
            className="border rounded-2xl p-10 w-100 bg-blue-200 flex flex-col">
        <label htmlFor="name" className="text-sm font-semibold">Name</label>
        <input 
        id='name'
        name='name'
        type="text"
        value={name}
        placeholder='Enter your Name'
        onChange={(e)=> {setName(e.target.value)}}
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />
         {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <label htmlFor="email"  className="text-sm font-semibold mt-2">Email</label>
        <input 
        id='email'
        name='email'
        type="text"
        value={email}
        placeholder='Enter your Email'
        onChange={(e)=>{setEmail(e.target.value)}}
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

         <label htmlFor="password" className="text-sm font-semibold mt-2">Password</label>
        <input 
        id='password'
        name='password'
        type="text"
        value={password}
        placeholder='Enter your password'
        onChange={(e)=>{setPassword(e.target.value)}}
        className="border rounded-xl bg-gray-300 p-2 mt-2"
         />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

         <label htmlFor="role" className="text-sm font-semibold mt-2">Roles</label>
         <select 
         value={role} 
         onChange={(e)=>{setRole(e.target.value)}}
         className="border rounded-xl bg-gray-300 p-2 mt-2"
         >
            <option value="" disabled>Select Role</option>
            {roles.map((r) => (
            <option key={r} value={r}>
            {r}
            </option>
            ))}
        </select>

        <div className="flex justify-center mt-6">
             <button
               type="submit"
               className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition">
                Register
             </button>
        </div>
            <div className="flex items-center justify-center mt-5">
                <p className="text-sm font-semibold items-center">Already have an account <Link href={"/login"} className="text-blue-500 underline">Login</Link> instead </p>
            </div>
            </form>    
    </div>
    
    </>
    
  )
}

export default Register
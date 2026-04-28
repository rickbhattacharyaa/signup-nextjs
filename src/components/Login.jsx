"use client"
import React from 'react'
import { useState } from 'react'
import * as z from 'zod'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErrors] = useState({})
    const router = useRouter()
    const fromSchema = z.object({
        email : z.email("email is invalid"),
        password : z.string().min(8, "Minimum length must be 8")
    })

        const handleLogin = (e) =>{
            e.preventDefault()
            const result = fromSchema.safeParse({email, password})

            if(!result.success){
                const errorFields = {}
                result.error.issues.forEach((err) => {
                    const field = err.path[0]
                    errorFields[field] = err.message;
                })

                setErrors(errorFields);
                return;
            }

            setErrors({})

            const users = JSON.parse(localStorage.getItem("users")) || [];

            const user = users.find(u => u.email === email)

            if(!user){
                setErrors({email : "Email is not registered"})
                return;
            }

            if(user.password !== password){
                setErrors({password : "Invalid Password"})
                return;
            }

            alert("Login Successfully")
            localStorage.setItem("currentUser", JSON.stringify(user));
            router.push("/dashboard")
            setEmail("");
            setPassword("")
        }
 return (
    <>
    <div className='flex justify-center items-center h-screen '>
        <form 
            onSubmit={handleLogin}
            className="border rounded-2xl p-10 w-100 bg-blue-200 flex flex-col">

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

        <div className="flex justify-center mt-6">
             <button
               type="submit"
               className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition">
                Login
             </button>
        </div>
            <div className="flex items-center justify-center mt-5">
                <p className="text-sm font-semibold items-center">Dont have an account please <Link href={"/register"} className="text-blue-500 underline">Register</Link> first </p>
            </div>
            </form>    
    </div>
    
    </>
    
  )
}

export default Login
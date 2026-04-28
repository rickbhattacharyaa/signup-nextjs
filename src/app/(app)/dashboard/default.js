"use client"
import React from 'react'
import { useState, useEffect } from 'react'
function Page() {
    const [user, setUser] = useState("")
    useEffect(()=>{
      setUser(JSON.parse(localStorage.getItem("currentUser")))
    }, [])
  
    if(!user) return null;
   return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Welcome, {user.name}
        </h1>
      </div>
    );
}

export default Page


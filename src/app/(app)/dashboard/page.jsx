"use client"
import React, { useEffect, useState } from 'react'

function DashboardPage() {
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

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-gray-100 rounded">
          <h2 className="font-semibold">Tasks</h2>
          <p>12</p>
        </div>

        <div className="p-4 bg-gray-100 rounded">
          <h2 className="font-semibold">Projects</h2>
          <p>5</p>
        </div>

        <div className="p-4 bg-gray-100 rounded">
          <h2 className="font-semibold">Messages</h2>
          <p>3</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage
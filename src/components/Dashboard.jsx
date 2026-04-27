"use client";

import { menuConfig } from "@/lib/menuConfig";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
function Dashboard() {
  const [role, setRole] = useState(null);
  const router = useRouter()
  
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setRole(user?.role);
  }, []);

  const menu = menuConfig[role] || [];

  if (!role) return null; 

  const handleLogout = () => {
    alert("Are you want to Logout?")
    localStorage.removeItem("currentUser");
    alert("Logout successfully");
     router.push("/login")
  }

  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">

      {/* Left */}
      <div className="font-bold text-lg">MyApp</div>

      {/* Center */}
      <ul className="flex gap-6">
        {menu.map((item) => (
          <li key={item.path}>
            <Link href={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>

      {/* Right */}
      <div>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
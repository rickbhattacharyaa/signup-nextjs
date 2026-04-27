// PublicRoute.jsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PublicRoute({ children }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
    if (user) {
      router.replace("/dashboard");
    } else {
      setMounted(true); 
    }
  }, []);


  if (!mounted) return null;

  return children;
}
"use client"
import axios from "axios";
import Link from "next/link";
import React, { useState, useEffect } from "react"
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation";

export default function Profilepage() {

  const router = useRouter()
  const [data, setData] = useState("nothing")
  const [countdown, setCountdown] = useState(6)  // countdown for redirecting to h.p

  // auto-redirect countdown after login
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(timer);
          router.push("/");
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const logout = async () => {
    try {
      await axios.get('/api/users/logout')
      toast.success('logout successful')
      router.push('/login')
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message)
    }
  }

  const getUserDetails = async () => {
    const res = await axios.get('/api/users/me')
    console.log(res.data);
    setData(res.data.data._id)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">

      {/* success message + countdown */}
      <div style={{
        background: "#f0fff4",
        border: "1.5px solid #68d391",
        borderRadius: "10px",
        padding: "1rem 2rem",
        marginBottom: "2rem",
        textAlign: "center"
      }}>
        <p style={{ fontSize: "1.1rem", fontWeight: "600", color: "#276749" }}>
          ✅ You have successfully logged in!
        </p>
        <p style={{ color: "#276749", marginTop: "4px" }}>
          Redirecting you to the home page in {countdown}...    
        </p>
      </div>

      <h1>Profile</h1>
      <hr />
      <p>Profile page</p>

      <h2 className="px-4 py-2 rounded bg-cyan-400">
        {data === 'nothing' ? "Nothing" : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>

      <hr />

      <button
        onClick={logout}
        className="bg-blue-500 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">
        Logout
      </button>

      <button
        onClick={getUserDetails}
        className="bg-green-600 hover:bg-green-900 text-white font-bold py-2 px-4 rounded">
        Get User Details
      </button>

      <Link href="/" style={{ marginTop: "2rem" }}>← Back to Home</Link>

    </div>
  )
}
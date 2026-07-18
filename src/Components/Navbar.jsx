
import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import toast from "react-hot-toast";
import { account } from "../lib/appwrite";
import { logout } from "../Redux/authsSice";



export const Navbar = () => {
 const[loading,setLoading]=useState(false)
   const navigate=useNavigate()
   const dispatch=useDispatch()
   const{usersession}=useSelector((state)=>state.auth)

    const logoutSession=async ()=>{
        try{
            setLoading(true)
        await account.deleteSessions(
            usersession.$id
        )
        dispatch(logout())
        toast.success("logout successfully")
        navigate("/login")
    }
    catch(error){
        toast.error("error occured",error.message)
    }
    finally{
        setLoading(false)
    }
}
  
  
   
  
  return (
   <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-6">
    <div className="flex items-center justify-between h-16">

      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-extrabold text-blue-600 tracking-tight hover:text-blue-700 transition"
      >
        Blog<span className="text-gray-900">App</span>
      </Link>

      {/* Menu */}
      <div className="flex items-center space-x-8">

        <Link
          to="/"
          className="text-gray-700 font-medium hover:text-blue-600 transition"
        >
          Home
        </Link>

        <Link
          to="/about"
          className="text-gray-700 font-medium hover:text-blue-600 transition"
        >
          About
        </Link>

        <Link
          to="/contact"
          className="text-gray-700 font-medium hover:text-blue-600 transition"
        >
          Contact
        </Link>

        {/* Auth Section */}
        <div className="flex items-center space-x-3">
          {usersession ? (
            <>
              <Link to={`/dashboard/${usersession.userId}`}>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                  Dashboard
                </button>
              </Link>

              <button
                onClick={logoutSession}
                className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Signing out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition">
                  Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>

      </div>
    </div>
  </div>
</nav>

  );
};


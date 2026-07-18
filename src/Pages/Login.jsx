import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { account } from "../lib/appwrite";
import {  setUsersession } from "../Redux/authsSice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
export const Login=()=> {
  const dispatch=useDispatch()
  const {usersession}=useSelector((state)=>state.auth)
  const [loading,setLoading]=useState(false)
  const navigate=useNavigate()
   const {
      register,
      handleSubmit,
      formState: { errors, isValid }
    } = useForm({ mode: "onChange" });

     const login = async (data) => {
  try {
    setLoading(true)
    const response = await account.createEmailPasswordSession({
      email:data.email,
      password:data.password
  })
    console.log(response)
    localStorage.setItem("user",JSON.stringify(response))
    dispatch(setUsersession(response))
    toast.success("Login Successfull")
    navigate(`/dashboard/${usersession?usersession.userId:response.userId}`);
  } catch (error) {
    console.log("error occur while login", error)
    toast.success(error.message)
  }
  finally{
    setLoading(false)
  }

}

  return (
   <div className="min-h-screen flex items-center justify-center bg-pink-300">
  <form
    onSubmit={handleSubmit(login)}
    className="w-full max-w-sm bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-100"
  >
    {/* Heading */}
    <div className="text-center mb-6">
      <h1 className="text-3xl font-extrabold text-gray-800">Welcome Back </h1>
     
    </div>

    {/* Email */}
    <div className="mb-4">
      <input
        type="email"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email format",
          },
        })}
        placeholder="Email address"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      {errors.email && (
        <p className="text-red-500 text-xs mt-1">
          {errors.email.message}
        </p>
      )}
    </div>

    {/* Password */}
    <div className="mb-4">
      <input
        type="password"
        {...register("password", {
          required: "Password is required",
          pattern: {
            value:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
            message:
              "Min 8 chars, 1 uppercase, 1 lowercase, 1 number & 1 special char",
          },
        })}
        placeholder="Password"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      {errors.password && (
        <p className="text-red-500 text-xs mt-1">
          {errors.password.message}
        </p>
      )}
    </div>

    
   

    {/* Submit */}
    <button
      type="submit"
      disabled={loading}
      className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? "Signing in..." : "Sign In"}
    </button>

    
   
  </form>
</div>

  );
}

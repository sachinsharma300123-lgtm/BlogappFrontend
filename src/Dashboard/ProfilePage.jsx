import React, { useEffect, useState } from 'react'
import {getUserData,updateUserData} from "../lib/database"
import { data, useParams } from 'react-router-dom'
import {useForm} from "react-hook-form"
import toast from "react-hot-toast"
import { useNavigate } from 'react-router-dom'

export const ProfilePage = () => {
    const{userid}=useParams()
    const[userData,setUserData]=useState({})
    const[profilepreview,setProfilepreview]=useState("")
    const[loading,setLoading]=useState(false)
    const navigate=useNavigate()
    const{register,handleSubmit,formState:{errors},reset,watch}=useForm({
        defaultValues:userData || {}
    })

    // get user data from appwrite
    const getuser=async()=>{
        const d=await getUserData(userid)
        console.log(d)
        setUserData(d.rows[0])
    }

    const ProfilePic=watch("ProfilePic")

    // profile preview
        useEffect(()=>{
         const selectedFile=ProfilePic?.[0]
       
         if(selectedFile instanceof File){
           const filereader=new FileReader()
           filereader.onloadend=()=>{
             // console.log(filereader.result)
             setProfilepreview(filereader.result)
           }
           filereader.readAsDataURL(ProfilePic[0])
       
         }
         else if(userData?.ProfilePic && typeof userData?.ProfilePic=="string"){
           setProfilepreview(userData.ProfilePic)
         }
       
       
       
       
         },[ProfilePic])

        //  update profile
        const updateProfile=async(data)=>{
            setLoading(true)
            const res=await updateUserData(userData.$id,data)
            console.log(res)
            setLoading(false)
            if(res){
                
                toast.success("profile updated")
            }
            else{
                toast.error("profile not updated")
            }
            navigate(`/dashboard/${userid}`)
                
            }
        


    useEffect(()=>{
       getuser()
    },[])

    useEffect(()=>{
        reset(userData)
    },[userData])


  return (
 <>
  <div className="mx-auto w-full md:w-1/2 mt-10 bg-white shadow-xl rounded-2xl p-6 md:p-8 border border-gray-200">

  {/* Heading */}
  <h2 className="text-2xl md:text-3xl text-center font-bold text-gray-800 mb-6">
    Update Profile
  </h2>

  <div>
    <form onSubmit={handleSubmit(updateProfile)} className="space-y-6">

      {/* Profile Image */}
      <div className="flex flex-col items-center gap-4">
        {profilepreview && (
          <img
            src={profilepreview}
            alt="ProfilePic"
            className="rounded-full h-32 w-32 object-cover border-4 border-gray-100 shadow-md"
          />
        )}

        <input
          type="file"
          className="block w-full text-sm text-gray-500 
          file:mr-4 file:py-2 file:px-4 
          file:rounded-full file:border-0 
          file:text-sm file:font-semibold 
          file:bg-blue-50 file:text-blue-700 
          hover:file:bg-blue-100 cursor-pointer"
          {...register("ProfilePic")}
        />
      </div>

      {/* Name Fields */}
      <div className="flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="First Name"
          className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
          {...register("FirstName", {
            required: {
              value: true,
              message: "FirstName is required",
            },
          })}
        />

        <input
          type="text"
          placeholder="Last Name"
          className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
          {...register("LastName", {
            required: {
              value: true,
              message: "LastName is required",
            },
          })}
        />

      </div>

      {/* Bio */}
      <div>
        <textarea
          rows={6}
          placeholder="Enter bio..."
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition resize-none"
          {...register("Bio")}
        ></textarea>
      </div>

      {/* Submit */}
      <div className="text-center">
        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white text-lg px-6 py-3 rounded-lg 
          hover:bg-gray-800 transition 
          disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </div>

    </form>
  </div>
</div>
    </>
  )
}

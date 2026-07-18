import React, { useEffect } from 'react'
import {  tablesDB } from '../lib/appwrite'
import { Query }from 'appwrite'
import { useParams } from 'react-router-dom'
import { setUserData } from '../Redux/userSlice'
import { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { Allpost } from './Allpost'
import { Link } from 'react-router-dom'

export const Dashboard = () => {
  const[loading,setLoading]=useState(false)
  const{userData}=useSelector((state)=>state.user)    
  const dispatch=useDispatch()
  const{userid}=useParams()

  const getUserData=async()=>{
    try{
      setLoading(true)
      const response=await tablesDB.listRows({
          databaseId: import.meta.env.VITE_DATABASE_ID,
    tableId:  import.meta.env.VITE_COLLECTION_USER_ID,
         queries:[Query.equal("UserId",userid)]
      });
      console.log(response)
      dispatch(setUserData(response.rows[0]))
      
    }
    catch(error){
      console.log("error occur while fetching data",error)
      
    }
    finally{
      setLoading(false)
    }

  }
  useEffect(()=>{
    getUserData()
  },[userid])
  return (
 <>
  {loading ? (
    <p className="text-center mt-10 text-lg font-semibold">Loading...</p>
  ) : (
    <>
      {/* Cover Section */}
      <div className="relative w-full h-[300px]">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDl3KqyhPgyMlhhRa-GsALIV0f257LBn-_bw&s"
          alt="cover"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Profile Card */}
      <div className="max-w-5xl mx-auto -mt-24 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left Section */}
          <div className="flex items-center gap-5">
            <img
              src={
                userData?.ProfilePic ||
                `https://api.dicebear.com/9.x/initials/svg?seed=${userData?.FirstName} ${userData?.LastName}`
              }
              alt="ProfilePic"
              className="h-20 w-20 rounded-full border-4 border-white shadow-lg"
            />

            <div>
              <h2 className="text-2xl font-bold uppercase">
                {userData?.FirstName} {userData?.LastName}
              </h2>
              <p className="text-gray-500">{userData?.Email}</p>

              <Link
                to={`/editprofile/${userid}`}
                className="inline-block mt-2 text-sm px-4 py-1 bg-cyan-500 text-white rounded-full hover:bg-cyan-600 transition"
              >
                Edit Profile
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div>
            <Link
              to={`/createblog/${userid}`}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full font-semibold shadow-md hover:scale-105 transition"
            >
              + Create Blog
            </Link>
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="w-full bg-gray-100 mt-10 py-10">
        <div className="max-w-5xl mx-auto ">
          <Allpost />
        </div>
      </div>
    </>
  )}
</>
)
}
import React, { useState } from 'react'
import { BlogForm } from './BlogForm'
import { createPost } from '../lib/database'
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

export const Createblogpage = () => {
  const[loading,setLoading]=useState(false)
  const navigate=useNavigate()
  const{userid}=useParams()

  const submitPost=async(data)=>{
    setLoading(true)
  const res=await createPost(data,userid)
  if(res){
     console.log(res)
  toast.success("blog created successfully")
  navigate(`/dashboard/${userid}`)

  }
  else{
    toast.error("error occured while creating blog")
  }
  setLoading(false)


  }
  return (
    <>
    {/* <h1 className='text-3xl text-center my-5 text-black'>Createblogpage</h1> */}
    <BlogForm submitPost={submitPost} loading={loading}/>
    </>
  )
}

import React, { useEffect, useState } from 'react'
import {BlogForm} from './BlogForm';
import { useParams } from 'react-router-dom';
import { getPostById,updatePostById } from '../lib/database';
import{toast} from "react-hot-toast"


export const EditBlog = () => {

  const{postid}=useParams()
  const [post,setPost]=useState()
  const[loading,setLoading]=useState(false)

  const getpost=async()=>{
    const res=await getPostById(postid)
    setPost(res)
    console.log(res)
  }

  useEffect(()=>{
    getpost()
  },[postid])

  const submitPost= async(data)=>{
    setLoading(true)
    const res=await updatePostById(postid,data)
    setLoading(false)
    if(res){
      console.log(res)
      toast.success("Post updated successfully")
      
    }
    else{
      toast.error("Error while updating post")
    }
    
  }


  return (
    <>
    <h2 className='text-3xl text-black text-center my-5'>EDIT BLOG</h2>
    <BlogForm isEdit={true} defaultValue={post} submitPost={submitPost} loading={loading}/>
    </>
  )
}

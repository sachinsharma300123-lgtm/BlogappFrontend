import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getUserPost,deletePostById } from '../lib/database'
import { BlogCard } from './BlogCard'
import { toast } from 'react-hot-toast'


export const Allpost = () => {
    const{userid}=useParams()
    const[loading,setLoading]=useState(false)
    const[post,setPost]=useState([])
    const getpost=async()=>{
        setLoading(true)
        const post=await getUserPost(userid)
        console.log(post)
        setPost(post.rows)
        setLoading(false)
    }

      useEffect(()=>{
        getpost()
      },[])

      const deletepost=async(id)=>{
     const check=confirm("Are you sure you want to delete this post?")
     if(check){
    const res=await deletePostById(id)
     if(res){
      console.log("delete post=",res)
      toast.success("post deleted successfully")
      getpost()
    }
    else{
      toast.error("error occured while deleting post")
    }
     }
   
  

  }
  return (
    <>
   {
  loading ? (
    /* Loading UI */
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin mb-4"></div>
      <p className="text-lg text-gray-600 tracking-wide">
        Fetching All Posts...
      </p>
    </div>
  ) : (
    <div className="w-11/12 max-w-7xl mx-auto py-12">

      {/* Page Title */}
      <h3 className="text-4xl font-extrabold text-center text-gray-900 mb-12">
        All Posts
      </h3>

      {/* Content */}
      <div className="bg-gray-50 rounded-2xl p-6 shadow-inner">

        {post?.length == 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24">
            <p className="text-3xl font-semibold text-gray-800 mb-2">
              Create Your First Post 
            </p>
            <p className="text-gray-500 text-lg">
              Start writing and share your thoughts with the world.
            </p>
          </div>
        ) : (
          /* Cards Layout */
          <div className="flex flex-wrap justify-center gap-8">
            {post?.map((obj, index) => {
              return (
                <BlogCard key={index} obj={obj} deletepost={deletepost} />
              )
            })}
          </div>
        )}

      </div>
    </div>
  )
}

   
    </>
  )
}


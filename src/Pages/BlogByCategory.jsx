import React, { useEffect, useState } from 'react'
import { getAllPost } from '../lib/database'
import { HomeBlogCard } from './HomeBlogCard'
import { useParams } from 'react-router-dom'


export const BlogByCategory = () => {
    const {category}=useParams()
    console.log(category)

    const[post,setPost]=useState([])
    useEffect(()=>{
        const fetchPosts=async()=>{
            const posts=await getAllPost()
            const filtereddata=posts.rows.filter((obj)=>obj.category==category)
            setPost(filtereddata)
        }
        fetchPosts()
    },[])
  return (
    <>
    <h2 className='text-3xl text-black  font-bold text-center my-10'> Posts Related to {category}</h2>
    <div className='flex flex-wrap justify-center gap-10'>
    {
        post?.map((blog,index)=>{
            return(
             <HomeBlogCard post={blog}/>
            )
        })
    }
    </div>
    </>
  )
}

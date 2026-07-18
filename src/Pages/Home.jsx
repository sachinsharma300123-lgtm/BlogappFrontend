import React, { useEffect, useState } from 'react'
import {getAllPost} from "../lib/database"
import {HomeBlogCard} from "./HomeBlogCard"
import { blogCategories } from '../Data/data'
import { Link } from 'react-router-dom'
import Hero from './Hero'

export const Home = () => {
  const[posts,setPosts]=useState([])
  const Allpost=async()=>{
    const posts=await getAllPost()
    console.log(posts)
    setPosts(posts.rows.slice(0,5))

  }
  


  useEffect(()=>{
     Allpost()
  },[])
  return (
    <>
    {/* herosection */}
    <Hero/>
    {/* category section */}
    {/* latest blogs */}
    <div className='my-8 mx-4'>
        <h2 className='text-3xl font-bold text-center my-8'>Latest Blogs</h2>
    <div className='flex gap-10 flex-wrap justify-center'>
      {
        posts?.map((post,index)=>{
          return(
           <HomeBlogCard post={post} key={post.$id}/>
          )

        })
      }
    </div>
    </div>

    <div>
        <h2 className='text-4xl font-bold text-black  text-center my-10'>Explore Topics</h2>
    
    {/* explore by categories */}
    <div className='grid grid-cols-4 grid-rows-3 gap-3 w-3/4 mx-auto'>
    {
        blogCategories.map((cat,index)=>{
            return(
              <Link key={index} to={`/blogbycategory/${cat}`}>
               <div className='h-24 w-56 rounded shadow-2xs shadow-blue-200 bg-black flex items-center px-5'>
                    <p className='text-xl text-white font-bold'>{cat}</p>
                </div>
              </Link>
            )
        })
    }
    </div>
    </div>
    

    </>
  )
}
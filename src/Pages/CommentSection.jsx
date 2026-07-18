import React from 'react'
import {useForm} from "react-hook-form"
import { postComment } from '../lib/database'
import { toast } from 'react-hot-toast'

export const CommentSection = ({postid,userid,cmnt}) => {
  const {register, handleSubmit} = useForm();

  const commentonpost=async(data)=>{
   const res=await postComment(data,userid,postid,cmnt)
   console.log(res)
   if(res!=undefined){
    toast.success("comment posted successfully")
   }
   else{
    toast.error("error occured while posting comment")
   }
  }
  return (
    <>
    
    <div>
      <div>
       <form onSubmit={handleSubmit(commentonpost)} className="mt-8">
  <textarea
    {...register("comment")}
    className="w-full border border-gray-300 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
    rows={4}
    placeholder="Write your comment here..."
  ></textarea>

  <button
    type="submit"
    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg py-2 px-6 transition duration-300"
  >
    Post Comment
  </button>
</form>
      </div>
    </div>
    </>
  )
}

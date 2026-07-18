import React, { use } from 'react'
import { blogCategories,blogTags } from '../Data/data'
import SunEditor,{ buttonList }  from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css';
import {useForm} from "react-hook-form"
import { useEffect, useState } from 'react';

export const BlogForm = ({submitPost,loading,isEdit=false,defaultValue=null}) => {
  const{register,handleSubmit,setValue,watch,reset,formState:{errors}}=useForm(
     {
    defaultValues:defaultValue
  }
  )
 
  const[thumbnailPreview,setThumbnailPreview]=useState("")
  const[tags,setTags]=useState([])
  


  // editor function
  const handleEditor=(content)=>{
    setValue("blogcontent",content)
  }

  // tags function
  const handleTags=(tag)=>{
    if(tags.includes(tag)){
      const newtags=tags.filter((t)=>t!=tag)
      setTags([...newtags])
    }
    else if(tags.length<5){
      setTags([...tags,tag])
    }
    else{
      setTags([...tags])
    }
    setValue("tags",tags)
  }



 



  const createPost=(data)=>{
    console.log(data)
  }



  // thumbnail preview
  const thumbnail=watch("thumbnail")
  useEffect(()=>{
  // console.log(thumbnail)
  const selectedFile=thumbnail?.[0]

  if(selectedFile instanceof File){
    const filereader=new FileReader()
    filereader.onloadend=()=>{
      // console.log(filereader.result)
      setThumbnailPreview(filereader.result)
    }
    filereader.readAsDataURL(thumbnail[0])

  }
  else if(defaultValue?.thumbnail && typeof defaultValue?.thumbnail=="string"){
    setThumbnailPreview(defaultValue.thumbnail)
  }




  },[thumbnail])

  useEffect(()=>{
    reset(defaultValue)
    if(defaultValue?.tags){
      setTags(defaultValue.tags)
    }
  },[defaultValue])
  return (
    <>
     <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
  <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8">
    
    {/* Header */}
    <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
     Create New Blog Post
    </h2>

    <form className="space-y-6" onSubmit={handleSubmit(submitPost)}>

      {/* Thumbnail */}
      <div>
        <label className="block text-lg font-medium mb-2">Thumbnail</label>
        <input
          type="file"
          accept="image/*"
          {...register("thumbnail", {
            // required: {
            //   value: true,
            //   message: "Please select a thumbnail",
            // },
          })}
          className="block w-full border rounded-lg p-2 focus:ring-2 focus:ring-black"
        />
        {errors.thumbnail && (
          <p className="text-red-600 text-sm mt-1">{errors.thumbnail.message}</p>
        )}

        {thumbnailPreview && (
          <img
            src={thumbnailPreview}
            alt="thumbnail"
            className="mt-4 w-32 h-32 object-cover rounded-full border shadow-md"
          />
        )}
      </div>

      {/* Title */}
      <div>
        <label className="block text-lg font-medium mb-2">Title</label>
        <input
          type="text"
          placeholder="Enter blog title"
          {...register("title", {
            required: { value: true, message: "Please enter title" },
            minLength: { value: 3, message: "Minimum 3 characters" },
            maxLength: { value: 80, message: "Maximum 80 characters" },
          })}
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-black"
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="block text-lg font-medium mb-2">Category</label>
        <select
          {...register("category", {
            required: { value: true, message: "Please select a category" },
          })}
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-black"
        >
          {blogCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-red-600 text-sm mt-1">{errors.category.message}</p>
        )}
      </div>

      {/* Tags */}
      <div>
        <label className="block text-lg font-medium mb-2">
          Tags (Max 5)
        </label>
        <div className="flex flex-wrap gap-2">
          {blogTags.map((tag) => (
            <button
              type="button"
              key={tag}
              onClick={() => handleTags(tag)}
              className={`px-4 py-1 rounded-full text-sm transition-all ${
                tags.includes(tag)
                  ? "bg-black text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
        {tags.length >= 5 && (
          <p className="text-red-700 text-sm mt-2">
            You can select only 5 tags
          </p>
        )}
      </div>

      {/* Editor */}
      <div>
        <label className="block text-lg font-medium mb-2">
          Blog Content
        </label>
        <div className="border rounded-lg overflow-hidden">
          <SunEditor
          setContents={defaultValue?.blogcontent}
            {...register("blogcontent")}
            onChange={handleEditor}
            setOptions={{
              buttonList: [
                ["undo", "redo"],
                ["font", "fontSize", "formatBlock"],
                ["bold", "underline", "italic", "strike"],
                ["fontColor", "hiliteColor"],
                ["align", "list", "table"],
                ["link", "image", "video"],
                ["fullScreen", "codeView"],
              ],
              minHeight: "300px",
            }}
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-lg font-medium mb-2">Status</label>
        <select
          {...register("status", {
            required: { value: true, message: "Status is required" },
          })}
          className="w-52 border rounded-lg p-2 focus:ring-2 focus:ring-black"
        >
          <option value="draft">Draft</option>
          <option value="publish">Publish</option>
        </select>
      </div>

      {/* Submit */}
      <div className="text-center">
        <button
          type="submit"
          disabled={loading}
          
         className="px-8 py-3 rounded-full bg-green-500 text-white font-semibold shadow-lg hover:scale-105 transition disabled:opacity-50"

        >
           {isEdit?loading?"updating post...":"Update Post":loading?"creating post...":"Create Post"}
        </button>
      </div>

    </form>
  </div>
</div>

    </>
  )
}


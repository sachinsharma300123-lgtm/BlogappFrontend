import React from 'react'
import { SquarePen,Eye,Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BlogCard = ({obj,deletepost}) => {

  
  return (
   <div className="group w-80 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden">

  {/* Thumbnail */}
  <div className=" relative overflow-hidden ">
    <img
      src={obj.thumbnail}
      alt="blog thumbnail"
      className="w-80 h-52 object-cover group-hover:scale-110 transition-transform duration-500"
    />

    {/* Status Badge */}
    <span
      className={`absolute top-4 left-4 px-4 py-1 text-sm font-semibold rounded-full shadow
        ${
          obj.status === "publish"
            ? "bg-green-600 text-white"
            : "bg-red-500 text-white"
        }
      `}
    >
      {obj.status.toUpperCase()}
    </span>

    {/* Category Badge */}
    <span
      className="absolute top-4 right-4 px-4 py-1 text-sm font-semibold rounded-full shadow bg-blue-600 text-white"
    >
      {obj.category?.toUpperCase()}
    </span>
  </div>

  {/* Content */}
  <div className="p-6 flex flex-col h-full">

    {/* Title */}
    <h5 className="mb-3 text-2xl font-bold tracking-tight text-gray-800 line-clamp-2">
      {obj.title}
    </h5>

    {/* Description */}
    <p
      className="mb-4 text-gray-600 text-sm leading-relaxed line-clamp-3"
      dangerouslySetInnerHTML={{ __html: obj.blogcontent }}
    ></p>

    <div className='flex gap-4 relative left-44'>
      <Link to={`/editblog/${obj.$id}`}>
        <SquarePen className='text-blue-500'/>
      </Link>
      <Link to={`/blogdetail/${obj.userId}/${obj.$id}`}>
        <Eye className='text-green-500' />
      </Link>
      <p>
        <Trash2 className='text-red-500' onClick={() => deletepost(obj.$id)} />
      </p>
    </div>

  </div>
</div>

  )
}

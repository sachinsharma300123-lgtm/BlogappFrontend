import React from "react";
import { SquarePen, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export const BlogCard = ({ obj, deletepost }) => {
  return (
    <div className="group w-full max-w-sm mx-auto bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden">

      {/* Thumbnail */}
      <div className="relative overflow-hidden">
        <img
          src={obj.thumbnail}
          alt="blog thumbnail"
          className="w-full h-48 sm:h-52 object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Status Badge */}
        <span
          className={`absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 text-xs sm:text-sm font-semibold rounded-full shadow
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
          className="absolute top-3 right-3 sm:top-4 sm:right-4 max-w-[45%] px-3 py-1 text-xs sm:text-sm font-semibold rounded-full shadow bg-blue-600 text-white truncate"
        >
          {obj.category?.toUpperCase()}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6 flex flex-col">

        {/* Title */}
        <h5 className="mb-3 text-xl sm:text-2xl font-bold tracking-tight text-gray-800 line-clamp-2">
          {obj.title}
        </h5>

        {/* Description */}
        <p
          className="mb-5 text-gray-600 text-sm leading-relaxed line-clamp-3"
          dangerouslySetInnerHTML={{ __html: obj.blogcontent }}
        />

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 mt-auto">
          
          <Link
            to={`/editblog/${obj.$id}`}
            className="p-1 rounded-md hover:bg-blue-50 transition"
          >
            <SquarePen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
          </Link>

          <Link
            to={`/blogdetail/${obj.userId}/${obj.$id}`}
            className="p-1 rounded-md hover:bg-green-50 transition"
          >
            <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
          </Link>

          <button
            type="button"
            onClick={() => deletepost(obj.$id)}
            className="p-1 rounded-md hover:bg-red-50 transition"
          >
            <Trash2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
          </button>

        </div>
      </div>
    </div>
  );
};
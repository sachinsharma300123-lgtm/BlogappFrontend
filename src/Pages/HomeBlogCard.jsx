import React from "react"
import { Link } from "react-router"

export const HomeBlogCard = ({ post }) => {
  return (
    <div className="group w-80 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      {/* Image + Category */}
      <div className="relative overflow-hidden">
        <img
          src={post.thumbnail}
          alt="post"
          className="h-52 w-80 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white shadow">
          {post.category || "Web Development"}
        </span>
      </div>

      {/* Date */}
      <div className="px-6 pt-4 text-sm text-gray-500">
        📅  {new Date(post?.$createdAt).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </div>

      {/* Content */}
      <div className="p-6 pt-2">
        <h5 className="mb-3 line-clamp-2 text-xl font-semibold tracking-tight text-gray-900 transition-colors group-hover:text-blue-600">
          {post.title}
        </h5>

        <p
          className="mb-6 line-clamp-3 text-sm text-gray-600"
          dangerouslySetInnerHTML={{ __html: post.blogcontent }}
        />

        {/* Footer */}
        <div className="flex items-center justify-between">
          <Link
            to={`/blogdetail/${post.userId}/${post.$id}`}
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
          >
            Read article →
          </Link>
        </div>
      </div>
    </div>
  )
}
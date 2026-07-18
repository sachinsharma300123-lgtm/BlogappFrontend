import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById, getUserData } from "../lib/database";
import { CommentSection } from "../Pages/CommentSection";



export const BlogDetail = () => {
  const { userid, postid } = useParams();
  const [post, setPost] = useState({});
  const [user, setUser] = useState({});

  const getdata = async () => {
    const res = await getPostById(postid);
    if (res) setPost(res);

    const userdata = await getUserData(userid);
    if (userdata) setUser(userdata.rows[0]);
  };

  useEffect(() => {
    getdata();
  }, [postid, userid]);

   

  return (
    <div className="bg-[#111827] min-h-screen flex justify-center items-start py-10 px-4">

      {/* 🔥 Main Card */}
      <div className="w-full max-w-3xl bg-[#1f2937] rounded-2xl shadow-xl p-6 md:p-8">

        {/* Category + Date */}
        <div className="flex items-center gap-4 text-sm text-gray-300">
          <span className="bg-blue-600 px-3 py-1 rounded-full text-white text-xs">
            {post?.category}
          </span>

          <span>
            {new Date(post?.$createdAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold mt-4 text-white">
          {post?.title}
        </h1>

        {/* Author Section */}
        <div className="flex items-center gap-4 mt-5">
          <img
            src={
              user?.ProfilePic ||
              `https://api.dicebear.com/9.x/initials/svg?seed=${user?.FirstName} ${user?.LastName}`
            }
            className="w-12 h-12 rounded-full"
            alt="author"
          />

          <div>
            <p className="font-semibold text-white">
              {user?.FirstName} {user?.LastName}
            </p>
            <p className="text-xs text-gray-400">Author</p>
          </div>
        </div>

        {/* Blog Content Box */}
        <div className="mt-6 bg-[#111827] border border-gray-700 rounded-xl p-5">
          <div
            className="text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post?.blogcontent }}
          />
        </div>

        {/* Tags */}
       {/* Tags */}
<div className="mt-6">
  <p className="text-sm text-gray-400 mb-2">Tags</p>

  <div className="flex flex-wrap gap-2">
    {post?.tags ? (
      (Array.isArray(post.tags) ? post.tags : [post.tags]).map((tag, index) => (
        <span
          key={index}
          className="bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-200"
        >
          #{tag}
        </span>
      ))
    ) : (
      <span className="text-gray-500 text-sm">No tags available</span>
    )}
  </div>
</div>

        {/* ✅ Bottom Author Card (added correctly) */}
        <div className="mt-8 bg-[#020617] border border-gray-700 rounded-xl p-5 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <img
              src={
                user?.ProfilePic ||
                `https://api.dicebear.com/9.x/initials/svg?seed=${user?.FirstName} ${user?.LastName}`
              }
              className="w-12 h-12 rounded-full"
              alt="author"
            />

            <div>
              <p className="font-semibold text-white">
                {user?.FirstName} {user?.LastName}
              </p>
              <p className="text-xs text-gray-400">
                MERN Stack Developer
              </p>
            </div>
          </div>

          <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200">
            Follow Author
          </button>
        </div>
        <CommentSection userid={userid} postid={postid} cmnt={post.comment} />

      </div>
    </div>
  );
};
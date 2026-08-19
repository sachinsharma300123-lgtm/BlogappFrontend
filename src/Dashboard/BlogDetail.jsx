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
    <div className="bg-[#111827] min-h-screen flex justify-center items-start py-5 sm:py-8 md:py-10 px-3 sm:px-4">

      {/* Main Card */}
      <div className="w-full max-w-3xl bg-[#1f2937] rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">

        {/* Category + Date */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-300">

          <span className="bg-blue-600 px-3 py-1 rounded-full text-white text-xs">
            {post?.category}
          </span>

          <span className="text-gray-400">
            {post?.$createdAt &&
              new Date(post.$createdAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
          </span>

        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mt-4 text-white leading-tight break-words">
          {post?.title}
        </h1>

        {/* Author Section */}
        <div className="flex items-center gap-3 sm:gap-4 mt-5">

          <img
            src={
              user?.ProfilePic ||
              `https://api.dicebear.com/9.x/initials/svg?seed=${user?.FirstName} ${user?.LastName}`
            }
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0"
            alt="author"
          />

          <div className="min-w-0">
            <p className="font-semibold text-white text-sm sm:text-base truncate">
              {user?.FirstName} {user?.LastName}
            </p>

            <p className="text-xs text-gray-400">
              Author
            </p>
          </div>

        </div>

        {/* Blog Content */}
        <div className="mt-5 sm:mt-6 bg-[#111827] border border-gray-700 rounded-xl p-3 sm:p-5 overflow-hidden">

          <div
            className="
              text-gray-300
              leading-relaxed
              text-sm
              sm:text-base
              break-words
              overflow-x-auto
            "
            dangerouslySetInnerHTML={{
              __html: post?.blogcontent,
            }}
          />

        </div>

        {/* Tags */}
        <div className="mt-5 sm:mt-6">

          <p className="text-sm text-gray-400 mb-2">
            Tags
          </p>

          <div className="flex flex-wrap gap-2">

            {post?.tags ? (
              (Array.isArray(post.tags) ? post.tags : [post.tags]).map(
                (tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-700 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm text-gray-200 break-all"
                  >
                    #{tag}
                  </span>
                )
              )
            ) : (
              <span className="text-gray-500 text-sm">
                No tags available
              </span>
            )}

          </div>
        </div>

        {/* Bottom Author Card */}
        <div className="mt-6 sm:mt-8 bg-[#020617] border border-gray-700 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Author */}
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">

            <img
              src={
                user?.ProfilePic ||
                `https://api.dicebear.com/9.x/initials/svg?seed=${user?.FirstName} ${user?.LastName}`
              }
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0"
              alt="author"
            />

            <div className="min-w-0">
              <p className="font-semibold text-white text-sm sm:text-base truncate">
                {user?.FirstName} {user?.LastName}
              </p>

              <p className="text-xs text-gray-400">
                MERN Stack Developer
              </p>
            </div>

          </div>

          {/* Follow Button */}
          <button
            className="
              w-full
              sm:w-auto
              bg-white
              text-black
              px-5
              py-2
              rounded-lg
              text-sm
              font-medium
              hover:bg-gray-200
              transition
            "
          >
            Follow Author
          </button>

        </div>

        {/* Comments */}
        <div className="mt-6 sm:mt-8">
          <CommentSection
            userid={userid}
            postid={postid}
            cmnt={post?.comment}
          />
        </div>

      </div>
    </div>
  );
};
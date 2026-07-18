import React from "react";
import { BookOpen, Users, Star, Award } from "lucide-react";

const Hero = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      
      {/* Icon */}
      <div className="mb-6 p-3 rounded-xl bg-white/10 backdrop-blur">
        <BookOpen className="w-6 h-6 text-white" />
      </div>

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-center">
        Discover
      </h1>

      <h2 className="text-4xl md:text-6xl font-bold text-center mt-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
        Amazing Stories
      </h2>

      {/* Description */}
      <p className="mt-6 text-gray-400 text-center max-w-2xl">
        Where passionate writers share insights, tutorials, and stories that
        inspire. Join our community of creators and readers exploring ideas
        that matter.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <button className="bg-white text-black px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-200 transition">
          Start Reading →
        </button>

        <button className="bg-white/10 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-white/20 transition">
          ▶ Watch Demo
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 w-full max-w-4xl">
        
        <div className="bg-white/5 p-6 rounded-xl text-center">
          <BookOpen className="mx-auto mb-2 text-blue-400" />
          <h3 className="text-xl font-semibold">0+</h3>
          <p className="text-gray-400 text-sm">Articles</p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl text-center">
          <Users className="mx-auto mb-2 text-purple-400" />
          <h3 className="text-xl font-semibold">10K+</h3>
          <p className="text-gray-400 text-sm">Readers</p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl text-center">
          <Star className="mx-auto mb-2 text-yellow-400" />
          <h3 className="text-xl font-semibold">0+</h3>
          <p className="text-gray-400 text-sm">Categories</p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl text-center">
          <Award className="mx-auto mb-2 text-green-400" />
          <h3 className="text-xl font-semibold">5★</h3>
          <p className="text-gray-400 text-sm">Rating</p>
        </div>

      </div>
    </div>
  );
};

export default Hero;
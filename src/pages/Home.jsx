import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-500 to-indigo-700 text-white px-6 py-16 flex items-center">
      <div className="max-w-4xl mx-auto flex flex-col justify-center space-y-8 text-center lg:text-left">
        
        {/* Hero text */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
          Take Notes. <br />
          Stay <span className="text-yellow-300">Organized</span>.
        </h1>

        <p className="text-lg md:text-xl text-blue-100">
          MyNotes helps you capture ideas, manage tasks, and keep everything safe 
          with <span className="font-semibold text-yellow-200">JWT Authentication</span>.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <Link
            to="/notes"
            className="bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-yellow-300 text-center"
          >
            🚀 Get Started
          </Link>
          <Link
            to="/register"
            className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-lg transform transition duration-300 hover:scale-105 hover:bg-gray-100 text-center"
          >
            ✨ Create Account
          </Link>
        </div>

        {/* Optional: subtle background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute bg-yellow-300 opacity-20 w-72 h-72 rounded-full -top-16 -left-16 animate-pulse"></div>
          <div className="absolute bg-blue-400 opacity-20 w-96 h-96 rounded-full -bottom-24 -right-24 animate-pulse"></div>
        </div>

      </div>
    </div>
  );
}

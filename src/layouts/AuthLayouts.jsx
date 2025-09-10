import React from 'react'
import { Link } from 'react-router-dom';

const AuthLayouts = (props) => {
  const {children, title, type} = props;
  return (
    <div>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-blue-500 to-indigo-700 px-6 pt-28">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-indigo-700 mb-6">
          {title} 👋
        </h2>

        {children}

        <p className="text-center text-gray-600 text-sm mt-6">
         {type === "Login" ? (
            <>
             Don’t have an account?{" "}
            <Link
                to="/register"
                className="text-indigo-600 font-semibold hover:underline"
            >
                Register
            </Link>
            </>
         ) : (
            <>
                Already have an account?{" "}
            <Link
                to="/login"
                className="text-indigo-600 font-semibold hover:underline"
            >
                Login
            </Link>
            </>
         )}
        </p>
      </div>
    </div>
    </div>
  )
}

export default AuthLayouts

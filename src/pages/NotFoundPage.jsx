import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';



const NotFoundPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="text-center">

            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              404 - Page Not Found
            </h1>

            <div className="mt-6 space-y-4">
              {user ? (
                <>
                  <Link
                    to="/"
                    className="w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => window.history.back()}
                    className="cursor-pointer w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300"
                  >
                    Go Back
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/signin"
                    className="w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NotFoundPage;

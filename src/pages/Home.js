import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [showLoginOptions, setShowLoginOptions] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Welcome to Event Management System
      </h1>

      {!showLoginOptions ? (
        <button
          onClick={() => setShowLoginOptions(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      ) : (
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center space-y-4 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-800">Choose Login Type</h2>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login-customer")}
              className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600"
            >
              Customer Login
            </button>
            <button
              onClick={() => navigate("/login-admin")}
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
            >
              Admin Login
            </button>
          </div>
          <button
            onClick={() => setShowLoginOptions(false)}
            className="text-gray-500 text-sm underline hover:text-gray-700 mt-3"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

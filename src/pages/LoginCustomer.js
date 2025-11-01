import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginCustomer() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      // Simulate signup logic
      alert(`✅ Account created successfully for ${name}`);
      setIsSignup(false);
    } else {
      // Simulate login logic
      if (email === "customer@example.com" && password === "1234") {
        alert("✅ Customer login successful!");
        navigate("/events");
      } else {
        alert("❌ Invalid credentials. Try again.");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          {isSignup ? "Customer Sign Up" : "Customer Login"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsSignup(false)}
                className="text-green-600 underline hover:text-green-700"
              >
                Login here
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsSignup(true)}
                className="text-green-600 underline hover:text-green-700"
              >
                Sign up
              </button>
            </>
          )}
        </p>

        <button
          onClick={() => navigate("/")}
          className="text-gray-500 underline hover:text-gray-700 mt-4 w-full"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

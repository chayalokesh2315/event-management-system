import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginAdmin() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [admins, setAdmins] = useState(
    JSON.parse(localStorage.getItem("admins")) || []
  );

  // Define a fixed secret key (can change this to anything)
  const ADMIN_SECRET_KEY = "EVENT-ADMIN-2025";

  const handleSignup = (e) => {
    e.preventDefault();

    if (secretKey !== ADMIN_SECRET_KEY) {
      alert("❌ Invalid Secret Key. Access Denied!");
      return;
    }

    const adminExists = admins.find((a) => a.email === email);
    if (adminExists) {
      alert("⚠️ Admin already exists! Try logging in.");
      return;
    }

    const newAdmin = { email, password };
    const updatedAdmins = [...admins, newAdmin];
    setAdmins(updatedAdmins);
    localStorage.setItem("admins", JSON.stringify(updatedAdmins));

    alert("✅ Admin signup successful!");
    setIsSignup(false);
    setEmail("");
    setPassword("");
    setSecretKey("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const admin = admins.find(
      (a) => a.email === email && a.password === password
    );

    if (admin) {
      alert("✅ Admin login successful!");
      navigate("/admin-dashboard");

    } else {
      alert("❌ Invalid credentials. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-300">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center text-red-700 mb-6">
          {isSignup ? "Admin Sign Up" : "Admin Login"}
        </h2>

        <form
          onSubmit={isSignup ? handleSignup : handleLogin}
          className="flex flex-col space-y-4"
        >
          <input
            type="email"
            placeholder="Email"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isSignup && (
            <input
              type="text"
              placeholder="Enter Admin Secret Key"
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              required
            />
          )}

          <button
            type="submit"
            className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-all"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
            className="text-gray-500 underline hover:text-gray-700 mt-2"
          >
            {isSignup
              ? "Already have an account? Login"
              : "Don’t have an account? Sign Up"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-gray-500 underline hover:text-gray-700 mt-2"
          >
            Back to Home
          </button>
        </form>
      </div>
    </div>
  );
}

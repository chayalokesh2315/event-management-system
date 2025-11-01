import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-center space-x-6 bg-gray-100 py-4 shadow">
      <Link to="/" className="text-blue-600 font-semibold hover:underline">
        Home
      </Link>
      <Link to="/events" className="text-blue-600 font-semibold hover:underline">
        Events
      </Link>
      <Link to="/about" className="text-blue-600 font-semibold hover:underline">
        About
      </Link>
      <Link to="/contact" className="text-blue-600 font-semibold hover:underline">
        Contact
      </Link>
    </nav>
  );
}

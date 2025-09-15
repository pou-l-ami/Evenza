// components/Navbar.jsx
import React from "react";

export default function Navbar({ onLogin, onSignup }) {
  return (
    <nav className="bg-purple-700 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold">Evenza</div>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:text-purple-200">Book Services</a>
          <a href="#" className="hover:text-purple-200">Order Products</a>
          <a href="#" className="hover:text-purple-200">Contact Us</a>
          <a href="#" className="hover:text-purple-200">Terms & Conditions</a>
          <a href="#" className="hover:text-purple-200">Place an Inquiry</a>
        </div>

        {/* Auth Buttons */}
        <div className="flex gap-3">
          <button onClick={onLogin} className="hover:text-purple-200">Log In</button>
          <button 
            onClick={onSignup}
            className="bg-white text-purple-700 px-4 py-2 rounded-lg font-semibold hover:bg-purple-100"
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

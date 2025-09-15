// components/SignupModal.jsx
import React from "react";

export default function SignupModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        <input type="text" placeholder="Full Name" className="w-full mb-3 px-4 py-2 border rounded-lg" />
        <input type="email" placeholder="Email" className="w-full mb-3 px-4 py-2 border rounded-lg" />
        <input type="password" placeholder="Password" className="w-full mb-4 px-4 py-2 border rounded-lg" />
        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Create Account</button>
        <button onClick={onClose} className="w-full mt-3 text-sm text-gray-500">Cancel</button>
      </div>
    </div>
  );
}

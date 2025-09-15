// src/App.js
// App.jsx
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";
import Footer from "./components/Footer";  // ✅ Import Footer

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="font-sans flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar onLogin={() => setShowLogin(true)} onSignup={() => setShowSignup(true)} />

      {/* Hero Section */}
      <section
        className="relative h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-white max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">Event Management Made Eaze!</h1>
          <p className="mb-6 text-lg">
            Plan your next event, find resources, and manage it smoothly with{" "}
            <span className="text-purple-400 font-semibold">Evenza</span>.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setShowSignup(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
            >
              Join Today
            </button>
            <button
              onClick={() => setShowLogin(true)}
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white text-center flex-grow">
        <h2 className="text-3xl font-bold mb-2">
          Plan your <span className="text-purple-600">Next Event</span> with Us!
        </h2>
        <p className="text-gray-600 mb-10">
          Evenza is a smart solution to manage your event smarter & easily…
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Schedule & Plan", desc: "Easily plan and schedule events", icon: "📅" },
            { title: "Manage Participants", desc: "Track and invite participants", icon: "👥" },
            { title: "Food & Catering", desc: "Find best food & catering services", icon: "🍽️" },
          ].map((f, i) => (
            <div key={i} className="p-6 border rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Login Modal */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      {/* Signup Modal */}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} />}
    </div>
  );
}

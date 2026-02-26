import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/home-bg.jpg"; // mee background image

const Home = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      
      {/* ================= NAVBAR ================= */}
      <header className="backdrop-blur-lg bg-white/20 border-b border-white/30 text-white">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <h1 className="text-xl font-semibold">
            Placement Management System Portal
          </h1>

          {/* Menu */}
          <nav className="space-x-8 hidden md:flex">
            <Link to="/" className="hover:text-purple-300">Home</Link>
            <Link to="/About" className="hover:text-purple-300">About</Link>
            <Link to="/Features" className="hover:text-purple-300">Features</Link>
            <Link to="/Pricing" className="hover:text-purple-300">Pricing</Link>
            <Link to="/Contact" className="hover:text-purple-300">Contact</Link>
            <Link to="/Dashboard" className="hover:text-purple-300">Dashboard</Link>
            <Link to="/students" className="hover:text-purple-300">Students</Link> {/* ✅ New */}
          </nav>

            {/* Login Button */}
            <Link
              to="/Login"
              className="bg-indigo-600 px-5 py-2 rounded-full hover:bg-orange-700 transition"
            >
              Login
            </Link>
             {/* Signup Button */}
            <Link
              to="/Signup"
              className="bg-orange-600 px-5 py-2 rounded-full hover:bg-indigo-700 transition"
            >
              Signup
            </Link>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div className="backdrop-blur-lg bg-white/20 border border-white/30 p-8 rounded-2xl shadow-xl text-white">
          
          <p className="text-purple-200 font-semibold mb-4 tracking-wide">
            PLACEMENT PORTAL
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Comprehensive and <br />
            effective Placement Portal
          </h2>

          <p className="text-gray-200 text-lg mb-8 leading-relaxed">
            Where the appropriate set of opportunities meet 
            the best collection of skills.
          </p>

          <button
            className="bg-gradient-to-r from-purple-600 to-indigo-600 
                       text-white px-8 py-3 rounded-full 
                       shadow-lg hover:scale-105 transition duration-300"
          >
            Contact Us For More
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="backdrop-blur-lg bg-white/20 border border-white/30 p-4 rounded-2xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
            alt="Placement"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </section>

    </div>
  );
};

export default Home;
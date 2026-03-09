import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/home-bg.jpg"; // mee background image
import Header from "../Components/Header";

const Home = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Header/>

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
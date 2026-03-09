import React from "react";
import { Link } from "react-router-dom";
import logo from '../assets/logo2.png'
const Header = () => {
  return (
    <header className="backdrop-blur-lg bg-white/20 border-b border-white/30 text-white">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <img src={logo} alt="" width={100}/>
          <h1 className="text-xl font-semibold">
            Placement Management
          </h1>

          {/* Menu */}
          <nav className="space-x-8 hidden md:flex">
            <Link to="/" className="hover:text-purple-300">Home</Link>
            <Link to="/About" className="hover:text-purple-300">About</Link>
            <Link to="/Features" className="hover:text-purple-300">Features</Link>
            <Link to="/Pricing" className="hover:text-purple-300" >Pricing</Link>
            <Link to="/Contact" className="hover:text-purple-300">Contact</Link>
            <Link to="/StudentSignup" className="hover:text-purple-300">StudentSignup</Link> {/* ✅ New */}
            <Link to="/student-login" className="hover:text-purple-300">Studentlogin</Link> {/* ✅ New */}
          </nav>

            {/* Login Button */}
            <Link
              to="/Login"
              className="bg-indigo-600 px-5 py-2 rounded-full hover:bg-orange-700 transition"
            >
              Admin Login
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
  );
};

export default Header;
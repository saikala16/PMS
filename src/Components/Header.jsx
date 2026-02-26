import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";

const Header = () => {
  return (
    <header className="backdrop-blur-lg bg-white/20 border-b border-white/30 text-white sticky top-0 z-50">
      
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img 
            src={Logo} 
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-xl font-semibold">
            Placement Portal
          </h1>
        </div>

        {/* Menu */}
        <nav className="space-x-8 hidden md:flex">
          <Link to="/" className="hover:text-purple-300">Home</Link>
          <Link to="/About" className="hover:text-purple-300">About</Link>
          <Link to="/features" className="hover:text-purple-300">Features</Link>
          <Link to="/pricing" className="hover:text-purple-300">Pricing</Link>
          <Link to="/contact" className="hover:text-purple-300">Contact</Link>
          <Link to="/Dashboard" className="hover:text-purple-300">Dashboard</Link>
        </nav>

      </div>

    </header>
  );
};

export default Header;
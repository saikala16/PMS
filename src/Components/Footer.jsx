import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            Placement Management System
          </h2>
          <p className="text-sm leading-relaxed">
            A centralized platform to manage campus recruitment activities,
            student applications, and company hiring processes efficiently.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">Home</li>
            <li className="hover:text-orange-500 cursor-pointer">Current Drives</li>
            <li className="hover:text-orange-500 cursor-pointer">Student Login</li>
            <li className="hover:text-orange-500 cursor-pointer">Admin Login</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>
          <p className="text-sm mb-2">
            📍 Channabasaveshwara Institute of Technology
          </p>
          <p className="text-sm mb-2">
            📞 +91 9876543210
          </p>
          <p className="text-sm">
            ✉ placement@cit.edu
          </p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex space-x-4">
            <button className="bg-gray-700 hover:bg-orange-600 px-4 py-2 rounded-full text-sm">
              Facebook
            </button>
            <button className="bg-gray-700 hover:bg-orange-600 px-4 py-2 rounded-full text-sm">
              Twitter
            </button>
            <button className="bg-gray-700 hover:bg-orange-600 px-4 py-2 rounded-full text-sm">
              LinkedIn
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Placement Management System. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

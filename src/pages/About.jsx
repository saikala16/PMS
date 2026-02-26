import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/About-bg.jpg"; // optional background image

const About = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-6 py-16"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="max-w-6xl w-full backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-2xl p-10 text-white">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-6">
          About Placement Management System
        </h1>

        <p className="text-center text-lg mb-10">
          Our Placement Portal is designed to help students connect with top
          companies and achieve their career goals with ease and transparency.
        </p>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-semibold mb-3">🎓 Our Mission</h2>
            <p className="text-sm leading-relaxed">
              We aim to simplify the campus recruitment process by providing a
              centralized platform where students can create profiles, apply
              for jobs, and track application status in real-time. Our goal is
              to bridge the gap between students and recruiters.
            </p>
          </div>

          {/* Right */}
          <div>
            <h2 className="text-2xl font-semibold mb-3">🚀 Key Features</h2>
            <ul className="list-disc list-inside text-sm space-y-2">
              <li>Student Profile Management</li>
              <li>Job Search and Applications</li>
              <li>Real-time Application Tracking</li>
              <li>Company Notifications</li>
              <li>Secure Login System</li>
            </ul>
          </div>

        </div>

        {/* College Info */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-3 text-center">
            🏫 Our Institution
          </h2>
          <p className="text-center text-sm max-w-2xl mx-auto">
            Aditya Degree and PG College is committed to providing quality
            education and excellent placement opportunities. Our placement
            portal enhances student success by connecting them with leading
            organizations across industries.
          </p>
           <p className="text-lg leading-relaxed text-center">
          The Placement Management System is a web-based platform designed to 
          simplify campus recruitment processes for students and administrators. 
          It allows students to create profiles, explore job opportunities, 
          and apply for placements efficiently.
        </p>

        <p className="mt-4 text-lg leading-relaxed text-center">
          Administrators can manage student data, post job opportunities, 
          track applications, and monitor placement activities in real time. 
          This system improves communication between students and recruiters.
        </p>

        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/contact">
            <button className="bg-green-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-green-300 transition">
              Contact Us
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;
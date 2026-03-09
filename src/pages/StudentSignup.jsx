import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import bgImage from "../assets/StudentSignup-bg.jpg";

const StudentSignup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }

    setError("");

    console.log("Student Registered:", formData);

    alert("Signup Successful ✅");

    navigate("/student-login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Glass Card */}
      <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 
                      p-8 rounded-2xl shadow-2xl w-96 text-white">

        <h2 className="text-2xl font-bold text-center mb-6">
          Student Signup
        </h2>

        {error && (
          <p className="text-red-300 text-sm text-center mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 border border-white/30 
                         rounded-lg focus:outline-none focus:ring-2 
                         focus:ring-blue-400 placeholder-white/70 text-white"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 border border-white/30 
                         rounded-lg focus:outline-none focus:ring-2 
                         focus:ring-blue-400 placeholder-white/70 text-white"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 border border-white/30 
                         rounded-lg focus:outline-none focus:ring-2 
                         focus:ring-blue-400 placeholder-white/70 text-white"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="mb-4 relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 border border-white/30 
                         rounded-lg focus:outline-none focus:ring-2 
                         focus:ring-blue-400 placeholder-white/70 text-white"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-white"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600/80 text-white py-2 rounded-lg 
                       hover:bg-blue-700 transition duration-300 backdrop-blur-lg"
          >
            Signup
          </button>

        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/student-login")}
            className="text-blue-300 cursor-pointer font-semibold"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default StudentSignup;
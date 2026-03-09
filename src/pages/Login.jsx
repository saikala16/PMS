import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bgImage from "../assets/login-bg.jpg";

const Login = () => {
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-2xl w-full max-w-md p-8 text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Admin Login
        </h2>

        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-lg bg-white/30 border border-white/40 focus:outline-none placeholder-white"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block mb-1">Password</label>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full px-4 py-2 rounded-lg bg-white/30 border border-white/40 focus:outline-none placeholder-white pr-10"
                required
              />

              {/* Eye Symbol */}
              <span
                className="absolute right-3 top-9 cursor-pointer text-xl"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁"}
              </span>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-white text-purple-700 py-2 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
            >
              Admin Login
            </button>
          </form>
        ) : (
          <div className="text-center">
            <h3 className="text-xl font-semibold text-green-300">
              ✅ Login Successful!
            </h3>
            <p className="mt-2">Redirecting to Dashboard...</p>
          </div>
        )}

        <p className="text-center text-sm mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="underline font-semibold">
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
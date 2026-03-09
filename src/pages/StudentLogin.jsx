import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const StudentLogin = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill all fields ❌");
      return;
    }

    setError("");

    alert("Student Login Successful ✅");

    // 👉 Direct Students Page
    navigate("/students");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1508780709619-79562169bc64')"
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Glass Card */}
      <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 
                      p-8 rounded-2xl shadow-2xl w-96 text-white">

        <h2 className="text-2xl font-bold text-center mb-6">
          🎓 Student Login
        </h2>

        {error && (
          <p className="text-red-300 text-sm text-center mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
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
              placeholder="Enter Password"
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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-green-600/80 text-white py-2 rounded-lg 
                       hover:bg-green-700 transition duration-300"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
};

export default StudentLogin;
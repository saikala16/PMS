import React, { useState } from "react";
import bgImage from "../assets/contact-bg.jpg"; // mee image path

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.message) {
      alert("✅ Message Sent Successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } else {
      alert("❌ Please fill all fields");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Glass Card */}
      <div className="relative backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-2xl w-full max-w-4xl p-10 text-white">
        
        <h2 className="text-3xl font-bold text-center mb-6">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Get In Touch</h3>
            <p>We are here to help students with placement opportunities.</p>

            <p>📧 Email: placement@portal.com</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📍 Address: Hyderabad, India</p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/30 border border-white/40 focus:outline-none placeholder-white"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/30 border border-white/40 focus:outline-none placeholder-white"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/30 border border-white/40 focus:outline-none placeholder-white"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-white text-indigo-600 py-2 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
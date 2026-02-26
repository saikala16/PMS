import React from "react";

const Features = () => {
  const features = [
    {
      title: "Student Management",
      desc: "Students can register, upload resume and manage their profiles easily.",
    },
    {
      title: "Job Applications",
      desc: "Students can search jobs and apply directly through the portal.",
    },
    {
      title: "Admin Dashboard",
      desc: "Admin can manage students, companies and placement drives.",
    },
    {
      title: "Notifications",
      desc: "Real-time notifications about new job opportunities and updates.",
    },
    {
      title: "Reports & Analytics",
      desc: "Generate placement reports and track performance statistics.",
    },
    {
      title: "Secure Login",
      desc: "Authentication system with secure login and user data protection.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-6 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c')",
      }}
    >
      {/* Dark Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative backdrop-blur-md bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-10 max-w-6xl w-full">
        <h2 className="text-4xl font-bold text-center text-white mb-10">
          Portal Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/30 border border-white/40 rounded-xl p-6 text-white shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
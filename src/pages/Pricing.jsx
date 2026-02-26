import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      features: [
        "Student Registration",
        "Limited Job Access",
        "Email Notifications",
      ],
    },
    {
      name: "Standard",
      price: "₹999",
      features: [
        "Full Job Access",
        "Resume Upload",
        "Application Tracking",
        "Notifications",
      ],
    },
    {
      name: "Premium",
      price: "₹1999",
      features: [
        "Priority Job Alerts",
        "Interview Preparation",
        "Placement Training",
        "Admin Support",
      ],
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-6 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521791136064-7986c2920216')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative backdrop-blur-md bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-10 max-w-6xl w-full">
        <h2 className="text-4xl font-bold text-center text-white mb-10">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/30 border border-white/40 rounded-xl p-8 text-white shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>

              <p className="text-3xl font-bold mb-6">{plan.price}</p>

              <ul className="mb-6 space-y-2">
                {plan.features.map((item, i) => (
                  <li key={i}>✔ {item}</li>
                ))}
              </ul>

              <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
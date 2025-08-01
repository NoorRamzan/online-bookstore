import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center  bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764] px-4 py-6">
      
      {/* Heading */}
      <span className="text-6xl md:text-6xl font-bold ">📚</span>
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 text-center mb-6">
        Welcome to Our Online Bookstore
      </h1>

      {/* Subheading */}
      <p className="text-center text-gray-600 text-base sm:text-lg mb-10">
        Please select your portal to continue
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-6">
        {/* User Button */}
        <button
          onClick={() => navigate("/Register")}
          className="bg-[#005F77] hover:bg-[#005F77] text-white px-8 py-4 rounded-full text-lg font-semibold shadow-md transition-all duration-300 w-64 text-center"
        >
          User
        </button>

        {/* Admin Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-[#DE5207] hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-md transition-all duration-300 w-64 text-center"
        >
          Admin
        </button>
      </div>

    </div>
  );
};

export default LandingPage;

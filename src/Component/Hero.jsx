import React, { useState, useEffect } from "react";
import hero1 from "../Component/images/Frame 216.png";
import { useNavigate } from "react-router-dom";
export default function Hero() {
  const [count, setCount] = useState(0);
    const navigate = useNavigate();

  useEffect(() => {
    let start = 0;
    const end = 100;
    const duration = 2000;
    const increment = Math.ceil(end / (duration / 50));

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(start);
    }, 50);
  }, []);

  const handleGetStarted = () => {
  navigate("/category/computer"); // 👈 Use a valid category name here
};


  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-[#aec7d3] via-[#fefeff] to-[rgb(163,230,241)] overflow-hidden">
      <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between">
        {/* Left Side */}
        <div
          className="text-[#2c2c54] flex flex-col justify-center px-6 lg:px-16 py-10 lg:w-1/2 space-y-6"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-easing="ease-in-out"
          data-aos-offset="100"
        >
          <h1 className="text-3xl md:text-4xl font-bold">
            Read PDF Books Online
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to BookNook your free gateway to a world of knowledge and
            imagination. Our platform offers a wide selection of free books.
          </p>
  <div className="flex space-x-4">
      <button
        onClick={handleGetStarted}
        className="border-2 border-[#DE5207] text-[#DE5207] px-6 py-3 rounded-md font-semibold hover:bg-blue-100 transition"
      >
        Get Started
      </button>
    </div>

          <h2 className="text-2xl font-semibold">Our Community</h2>
          <div className="flex items-center space-x-6">
            {/* Avatars */}
            <div className="flex -space-x-3">
              <img
                className="w-12 h-12 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="User 1"
              />
              <img
                className="w-12 h-12 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/men/45.jpg"
                alt="User 2"
              />
              <img
                className="w-12 h-12 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/women/50.jpg"
                alt="User 3"
              />
              <img
                className="w-12 h-12 rounded-full border-2 border-white"
                src="https://randomuser.me/api/portraits/men/60.jpg"
                alt="User 4"
              />
              <div className="w-12 h-12 flex items-center justify-center bg-gray-700 text-white text-sm font-semibold rounded-full border-2 border-white">
                +
              </div>
            </div>

            {/* Counter */}
            <div>
              <span className="text-3xl font-bold text-black">
                {count.toLocaleString()}K
              </span>
              <p className="text-gray-600 text-sm">Book Readers worldwide</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div
          className="w-full lg:w-1/2 flex justify-end items-center"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-easing="ease-in-out"
          data-aos-offset="100"
        >
          <img
            src={hero1}
            alt="Book Cover"
            className="w-full h-auto object-cover lg:object-contain"
            style={{ maxHeight: "657px" }}
          />
        </div>
      </div>
    </section>
  );
}

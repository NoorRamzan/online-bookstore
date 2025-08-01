import React from "react";
import heroImage from "../Component/images/pexel.png";
import Heading from "./Heading"; // ✅ Make sure the path is correct
import { useNavigate } from 'react-router-dom';
export default function EbookSection() {
  
   const navigate = useNavigate();

  const handleLoginClick = () => {
    // Navigate to a default category like Fiction
    navigate('/login'); // or '/product' if that's your categories page
  };
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-[#fefefe] to-[#f8f8ff] px-6 md:px-12">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div
          className="lg:w-1/2 text-[#2c2c54] space-y-6"
          data-aos="fade-right"
          data-aos-duration="800"
          data-aos-easing="ease-in-out"
          data-aos-offset="100"
        >
          <p className="text-sm uppercase text-[#DE5207] font-semibold tracking-wider ">
            BookNook
          </p>

          <Heading
            text="Explore, Read & Grow with BookNook’s Digital Library"
            size="text-3xl md:text-4xl"
            align="left"
          />

          <p className="text-lg text-gray-700">
            At OnlineBooks, we believe in open access to knowledge. That’s why we offer a wide range of books that are completely free to read online. From timeless classics to the latest educational resources, our platform is designed for readers.
          </p>

          <div className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="flex-1 p-3 border rounded-l-md text-gray-700 outline-none"
            />
            <button
      onClick={handleLoginClick}
      className="px-6 py-3 bg-[#DE5207] text-white font-semibold rounded-r-md hover:bg-[#c04606] transition"
    >
      Login
    </button>
          </div>
        </div>

        {/* Right Image */}
        <div
          className="lg:w-1/2 flex justify-center"
          data-aos="fade-left"
          data-aos-duration="800"
          data-aos-easing="ease-in-out"
          data-aos-offset="100"
        >
          <img
            src={heroImage}
            alt="Ebook"
            className="w-full max-w-lg rounded-md shadow-md object-cover"
          />
        </div>
      </div>
    </section>
  );
}


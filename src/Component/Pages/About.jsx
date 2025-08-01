import React from 'react';
import Navbar from '../Navbar';
import bgImage from '../images/aboutno.jpg';
import About1 from './About1';
import Auther from '../Auther';
import Footerset from '../Footer';

const AboutUs = () => {
  return (
    <>
      <Navbar />

      <section
        className="relative w-full h-[300px] md:h-[400px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.8)',
        }}
      >
        {/* Optional dark overlay to improve contrast */}
        <div className="absolute inset-0 bg-black opacity-40"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">About Us</h1>
          <div className="mt-4 bg-[#DE5207] px-4 py-2 rounded-md text-sm md:text-base font-medium text-white">
            HOME <span className="mx-1">›</span> ABOUT US
          </div>
        </div>
      </section>

      <About1 />
      <Auther />
      <Footerset />
    </>
  );
};

export default AboutUs;


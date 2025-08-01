import React from 'react';
import book1 from '../images/about12.jpg';
import book2 from '../images/about13.jpg';

const BooklandSection = () => {
  return (
    <section className="py-16 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Left: Images, Badge, and List + Button under 2nd image */}
        <div className="flex flex-col md:flex-row items-start gap-6 relative">
          {/* First image with badge */}
          <div className="relative">
            <img
              src={book1}
              alt="book one"
              className="w-[260px] h-[400px] object-cover rounded-lg shadow-md"
            />
            {/* Badge below first image */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-[#DE5207] text-white text-center px-6 py-4 rounded-lg shadow-lg w-[160px]">
              <h2 className="text-3xl font-bold">50+</h2>
              <p className="text-sm font-medium leading-5">
                Years of<br />Experience
              </p>
            </div>
          </div>

          {/* Second image + content below it */}
          <div className="flex flex-col items-center mt-1">
            <img
              src={book2}
              alt="book two"
              className="w-[260px] h-[250px] object-cover rounded-lg shadow-md"
            />
            <ul className="text-gray-700 mt-6 space-y-2 text-center">
              <li className="flex items-center gap-2 justify-center">✔ Comics & Graphics</li>
              <li className="flex items-center gap-2 justify-center">✔ Biography</li>
              <li className="flex items-center gap-2 justify-center">✔ Literary Collections</li>
              <li className="flex items-center gap-2 justify-center">✔ Children Fiction</li>
            </ul>
            <button className="mt-4 bg-[#DE5207] hover:bg-[#DE5207] text-white font-semibold px-6 py-2 rounded shadow-md transition">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Side Content with less spacing */}
        <div className="">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2a8c] mt-12">
            Bookland Is Best Choice For Learners
          </h2>
          <p className="text-gray-600 mb-4 text-justify leading-relaxed">
            There are many variations of passages of Lorem Ipsum available,
            but the majority have suffered alteration which don’t look even
            slightly believable. It Is A Long Established Fact That A Reader
            Will Be Distracted.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BooklandSection;

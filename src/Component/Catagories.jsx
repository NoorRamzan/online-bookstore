import React from "react";
import { useNavigate } from "react-router-dom";


// ✅ Import images
import book1 from "../Component/images/education.jpg";
import book2 from "../Component/images/health.jpg";
import book3 from "../Component/images/cooking.jpg";
import book4 from "../Component/images/business.jpg";
import book5 from "../Component/images/art.jpg";

// ✅ Category data
const categories = [
  { name: "Computer", image: book1 },    
  { name: "health & Nutrition", image: book2 },
  { name: "cooking", image: book3, large: true },
  { name: "business", image: book4 },
  { name: "Art", image: book5 },
];

const BrowseCategories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (name) => {
    navigate(`/category/${name}`);
  };

  return (
    
    <section className="py-16 bg-white px-4 sm:px-8">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#2c2c54]">Browse Categories</h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          Reading books keeps you relax and helps <br className="hidden sm:block" /> reduce stress
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-8xl mx-auto">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-lg group shadow cursor-pointer ${
              cat.large ? "row-span-2 col-span-2 sm:col-span-1 sm:row-span-2 sm:col-start-3" : ""
            }`}
            onClick={() => handleCategoryClick(cat.name)}
          >
            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover aspect-square sm:aspect-auto" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <span className="text-white text-lg sm:text-xl font-semibold animate-blink">
                {cat.name}
                <span className="text-white ml-1 animate-blink">|</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrowseCategories;

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Heading from "../Component/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

import business from "../Component/images/business.jpeg";
import cooking from "../Component/images/cooking.jpeg";
import adventure from "../Component/images/Adventure.jpeg";
import wisdom from "../Component/images/wisdom.jpeg";
import bio from "../Component/images/bio (1).jpeg";
import business1 from "../Component/images/new1.png";
import physics from "../Component/images/new2.png";
import health from "../Component/images/new3.png";

const categories = [
  { id: 1, title: "Biomechanices", image: bio },
  { id: 2, title: "Jam Recipe", image: cooking },
  { id: 3, title: "Business Process", image: business },
  { id: 4, title: "Wisdom Book", image: wisdom },
  { id: 5, title: "Adventure Book", image: adventure },
  { id: 6, title: "DEVELOPMENT GOALS", image: business1 },
  { id: 7, title: "Physics Book", image: physics },
  { id: 8, title: "Cardiac Life Support", image: health },
];

const Features = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(4);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    const updateCards = () => {
      const width = window.innerWidth;
      if (width < 640) setVisibleCards(1);
      else if (width < 768) setVisibleCards(2);
      else if (width < 1024) setVisibleCards(3);
      else setVisibleCards(4);
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const scrollLeft = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const scrollRight = () => {
    setStartIndex((prev) =>
      Math.min(prev + 1, categories.length - visibleCards)
    );
  };

  const visibleItems = categories.slice(startIndex, startIndex + visibleCards);

  return (
    <section className="bg-blue-100 py-16 sm:py-20 md:py-24 relative overflow-x-hidden">
      <div className="flex items-center justify-center mb-10 sm:mb-12">
        <Heading
          text="Top Features Book"
          align="center"
          size="text-3xl"
          className="mb-0"
          textColor="text-[#2c2c54]"
        />
      </div>

      <div
        className="relative border-[3px] border-blue-800 rounded-2xl px-4 sm:px-6 md:px-10 py-10 sm:py-14 mx-4 sm:mx-6 md:mx-16"
        data-aos="fade-up"
      >
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          disabled={startIndex === 0}
          className="absolute left-0 -ml-4 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white w-10 h-10 rounded-full flex items-center justify-center z-50 disabled:opacity-30"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Cards */}
        <div className="flex justify-center gap-6 md:gap-8 lg:gap-10 transition-all duration-300">
          {visibleItems.map((cat) => (
            <div
              key={cat.id}
              className="w-[220px] sm:w-[240px] md:w-[260px] flex-shrink-0 flex flex-col items-center text-center"
              data-aos="fade-up"
            >
              <div className="relative w-full h-[230px] flex items-center justify-center">
                <div className="absolute w-full h-full rounded-full border-[3px] border-dashed border-purple-400 animate-spin-slow bg-white" />
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-[130px] h-[180px] object-cover rounded z-10 shadow-md"
                />
                <span className="absolute -top-2 -right-2 bg-blue-900 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-20">
                  {String(cat.id).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-base sm:text-lg text-blue-900">
                {cat.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          disabled={startIndex + visibleCards >= categories.length}
          className="absolute right-0 -mr-4 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white w-10 h-10 rounded-full flex items-center justify-center z-50 disabled:opacity-30"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default Features;

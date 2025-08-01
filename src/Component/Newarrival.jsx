import React, { useState } from 'react';
import Bookcard from './Bookcard';
import new1 from '../Component/images/new1.jpeg';
import new2 from '../Component/images/new2.jpeg';
import new3 from '../Component/images/new3.jpeg';
import new4 from '../Component/images/new4.jpeg';
import new5 from '../Component/images/new5.jpeg';

const books = [
  {
    image: new1,
    category: 'Arts & Photography',
    title: 'Master of Photography — 2 Series Bundle',
    authors: 'Ellie Thomson, Henry',
    price: '$21.00',
  },
  {
    image: new2,
    category: 'Foods & Cookery',
    title: 'Mastering the Kitchen Series',
    authors: 'Ellie Thomson, Harry',
    price: '$21.00',
  },
  {
    image: new3,
    category: 'Business, Encyclopedias',
    title: 'Exploring the Creative Mind: Thinking Outside the Box',
    authors: 'Ellie Thomson, Lucy',
    price: '$24.00',
  },
  {
    image: new4,
    category: 'Romance',
    title: 'Raining — the most beloved love story of all time',
    authors: 'Lucy',
    price: '$29.00',
  },
  {
    image: new5,
    category: 'Computer Science',
    title: 'Data Structures Simplified',
    authors: 'Lucy',
    price: '$25.00',
  },
];

const NewArrivals = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleBooks = books.slice(startIndex, startIndex + 4);

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 4);
  };

  const handleNext = () => {
    if (startIndex + 4 < books.length) setStartIndex(startIndex + 4);
  };

  return (
    <section className="py-12 bg-white relative">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-1 text-[#2c2c54]">New Arrivals</h2>
        <p className="text-gray-500 text-sm">
          Reading helps you develop your communication skills
        </p>
      </div>

      {/* Arrow Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-blue-900 text-white disabled:opacity-50 z-10"
        disabled={startIndex === 0}
      >
        ←
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-blue-900 text-white disabled:opacity-50 z-10"
        disabled={startIndex + 4 >= books.length}
      >
        →
      </button>

      {/* Book Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 max-w-7xl mx-auto">
        {visibleBooks.map((book, index) => (
          <Bookcard key={index} {...book} />
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;

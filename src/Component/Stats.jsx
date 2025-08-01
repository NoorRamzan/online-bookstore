import React, { useEffect, useState } from 'react';
import { FaUsers, FaBook, FaStore, FaLeaf } from 'react-icons/fa';

const statsData = [
  { id: 1, icon: <FaUsers size={40} />, target: 125663, label: 'Happy Customers' },
  { id: 2, icon: <FaBook size={40} />, target: 50672, label: 'Book Collections' },
  { id: 3, icon: <FaStore size={40} />, target: 1562, label: 'Our Stores' },
  { id: 4, icon: <FaLeaf size={40} />, target: 457, label: 'Famous Writers' },
];

const StatCard = ({ icon, target, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    const totalDuration = 2000; // 2 seconds
    const incrementTime = 20;
    const step = Math.ceil(end / (totalDuration / incrementTime));

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(start);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="flex flex-col items-center group hover:scale-105 transition-all duration-300 cursor-pointer">
      <div className="border-2 border-dashed border-orange-400 p-6 rounded-lg mb-4 group-hover:shadow-md group-hover:bg-orange-50">
        <span className="text-orange-500">{icon}</span>
      </div>
      <h2 className="text-4xl font-bold text-indigo-900">{count.toLocaleString()}</h2> {/* Increased font size */}
      <p className="text-lg text-gray-600 text-sm mt-1">{label}</p> {/* Increased font size */}
    </div>
  );
};

const Stats = () => {
  return (
    <div className="w-full py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {statsData.map(stat => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            target={stat.target}
            label={stat.label}
          />
        ))}
      </div>
    </div>
  );
};

export default Stats;

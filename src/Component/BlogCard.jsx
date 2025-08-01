// src/components/BlogCard.js
import React from 'react';

const BlogCard = ({
  title,
  author,
  date,
  category,
  image,
  excerpt,
  content,
  index,
  expandedCardIndex,
  onToggleExpand,
}) => {
  const isExpanded = expandedCardIndex === index;

  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row transition-transform duration-300 hover:scale-[1.01]">
      <img
        src={image}
        alt={title}
        className="h-64 w-full md:w-64 object-cover"
      />
      <div className="p-6 flex flex-col justify-between w-full">
        <div>
          <h3 className="text-2xl font-bold text-[#2d2a8c] mb-2">{title}</h3>
          <p className="text-sm text-gray-500 mb-3">
            By <span className="font-medium">{author}</span> | {date} |{' '}
            <span className="italic">{category}</span>
          </p>
          <p className="text-gray-700 text-base mb-4">{excerpt}</p>

          {/* Expanded Summary */}
          {isExpanded && content && (
            <div className="text-gray-700 text-sm space-y-2 border-t pt-4 mt-2">
              {content.map((para, i) => (
                <p key={i}>• {para}</p>
              ))}
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => onToggleExpand(index)}
          className="text-[#2d2a8c] font-semibold hover:underline mt-4 text-left"
        >
          {isExpanded ? 'Show Less ▲' : 'Read More →'}
        </button>
      </div>
    </div>
  );
};

export default BlogCard;

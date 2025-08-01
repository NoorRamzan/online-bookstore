// src/components/BlogCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => (
  <div className="bg-white shadow-md rounded-lg p-4">
    <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover rounded-md mb-4" />
    <h2 className="text-xl font-bold text-[#2d2a8c]">{blog.title}</h2>
    <p className="text-sm text-gray-600 mb-2">
      By {blog.author} | {blog.date} | <i>{blog.category}</i>
    </p>
    <p className="text-gray-700 mb-4">{blog.excerpt}</p>
    <Link
      to={`/blogs/${blog.id}`}
      className="text-blue-600 font-semibold hover:underline"
    >
      Read More →
    </Link>
  </div>
);

export default BlogCard;

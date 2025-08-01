// src/pages/BlogDetail.js
import React from 'react';
import { useParams } from 'react-router-dom';
import Blogdata from '../Component/Blogdata';

const BlogDetail = () => {
  const { id } = useParams();
  const blog = Blogdata.find((item) => item.id === Number(id));

  if (!blog) {
    return <div className="text-center text-red-600 mt-10">Blog not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 mt-10 bg-white shadow-md rounded-lg">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left - Book Image */}
        <div className="w-full md:w-1/2">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[700px] object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Right - Blog Info */}
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl font-bold text-[#2d2a8c] mb-3">{blog.title}</h1>
          <p className="text-gray-600 text-sm mb-4">
            By <span className="font-semibold">{blog.author}</span> | {blog.date} |{' '}
            <span className="italic">{blog.category}</span>
          </p>
          {blog.content.map((para, index) => (
            <p key={index} className="text-gray-700 mb-3 text-base leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;

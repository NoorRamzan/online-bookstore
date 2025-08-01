// src/pages/Blogs.js
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footerset from '../Footer';
import BlogCard from '../BlogCard';
import blogData from '../Blogdata';

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedCardIndex, setExpandedCardIndex] = useState(null);

  const blogsPerPage = 4;
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogData.slice(indexOfFirstBlog, indexOfLastBlog);

  const totalPages = Math.ceil(blogData.length / blogsPerPage);
  const pageNumbers = [...Array(totalPages).keys()].map(num => num + 1);

  const handleToggleExpand = (index) => {
    setExpandedCardIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <Navbar />
      <section className="py-16 px-4 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2d2a8c] mb-12">
            Book Summaries & Insights
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              {currentBlogs.map((blog, index) => (
                <BlogCard
                  key={index}
                  {...blog}
                  index={index}
                  expandedCardIndex={expandedCardIndex}
                  onToggleExpand={handleToggleExpand}
                />
              ))}

              <div className="flex justify-center mt-6 space-x-2">
                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    onClick={() => setCurrentPage(num)}
                    className={`px-4 py-2 rounded-full text-sm ${
                      currentPage === num
                        ? 'bg-[#2d2a8c] text-white'
                        : 'bg-white text-[#2d2a8c] border border-[#2d2a8c]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
     <img
    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=300&q=80"
    alt="Book Cover"
    className="rounded-lg shadow-md w-[300px] h-[400px] object-cover"
  />

              <h3 className="text-xl font-semibold text-[#2d2a8c] mt-4">Recent Picks</h3>
              <div className="space-y-4">
                {blogData.slice(0, 3).map((blog, index) => (
                  <div key={index} className="border-b pb-3 flex items-center space-x-3">
                    <img src={blog.image} alt={blog.title} className="w-20 h-20 object-cover rounded-md" />
                    <div>
                      <h4 className="text-sm font-medium text-[#2d2a8c]">{blog.title}</h4>
                      <p className="text-xs text-gray-500">{blog.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footerset />
    </>
  );
};

export default Blogs;

import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from './Navbar';
import Footerset from './Footer';

const predefinedCategories = [
  "Physics",
  "Computer",
  "Business",
  "Story Book",
  "Cooking",
  "Art",
  "Health and Nutrition",
  "Philosophy",
  "Adventure & Action",
  "General & Literary",

];

const CategoryDetail = () => {
  const { name } = useParams();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooksByCategory = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/book/all?category=${name}&limit=100`
        );
        const data = await response.json();

        if (response.ok) {
          setBooks(data.books);
        } else {
          console.error("Error fetching category books:", data.message);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchBooksByCategory();
  }, [name]);

  const handleReadOnline = (pdfUrl) => {
    if (pdfUrl) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
    <Navbar />
    <div className="flex flex-col lg:flex-row gap-6 px-4 sm:px-6 lg:px-16 py-12 bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764] min-h-screen">
      
      {/* 📚 Book List */}
      <div className="flex-1">
        <h2 className="text-3xl font-bold text-white mb-10 text-center capitalize">
          {name} Books
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {books.length > 0 ? (
            books.map((book) => (
              <div
                key={book._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 flex flex-col"
              >
                {book.imageUrl ? (
                  <img
                    src={book.imageUrl}
                    alt={book.title}
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}

                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1 line-clamp-2">{book.title}</h3>
                    <p className="text-sm text-gray-500 mb-2 capitalize">
                      {book.category || "Uncategorized"}
                    </p>
                    {/* Optional: Add author or short description here if available */}
                    {/* <p className="text-sm text-gray-600 mb-3 line-clamp-2">{book.author}</p> */}
                  </div>
                  {book.pdfUrl ? (
                    <button
                      onClick={() => handleReadOnline(book.pdfUrl)}
                      className="mt-4 bg-[#DE5207] w-full text-white px-4 py-2 rounded hover:bg-[#c04606] transition"
                    >
                      📖 Read Online
                    </button>
                  ) : (
                    <span className="mt-4 text-red-500 text-sm">PDF Not Available</span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-white col-span-full text-center">
              No books found in this category.
            </p>
          )}
        </div>
      </div>

      {/* 📂 Sidebar with Categories */}
      <aside className="w-full lg:w-64 bg-white rounded shadow p-6 h-fit">
        <h3 className="text-xl font-bold mb-4 text-[#0f4764]">All Categories</h3>
        <div className="flex flex-col gap-2">
          {predefinedCategories.map((cat) => (
            <Link
              key={cat}
              to={`/category/${cat}`}
              className={`px-4 py-2 rounded-md font-medium text-center ${
                cat.toLowerCase() === name.toLowerCase()
                  ? "bg-[#DE5207] text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-[#0f4764]"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>
      </aside>
    </div>
    <Footerset />
    </>
  );
};

export default CategoryDetail;

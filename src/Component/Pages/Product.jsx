import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ProductSection = () => {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const limit = 100;
  const location = useLocation();

  const categoryOptions = [
    'All',
    'computer',
    'business',
    'story Book',
    'cooking',
    'art',
    'health and Nutrition',
    'philosophy',
    'Adventure & Action',
    'General & Literary',
    'physics',
  ];

  // Grab initial search term from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchFromQuery = params.get('search');
    if (searchFromQuery) setSearchTerm(searchFromQuery);
  }, [location.search]);

  // Fetch books from backend
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`http://localhost:3001/book/all?page=${page}&limit=${limit}`);
        const data = await response.json();
        if (response.ok) {
          setBooks(data.books);
          setTotalPages(data.totalPages || 1);
        } else {
          console.error('Failed to fetch books:', data.message);
        }
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };
    fetchBooks();
  }, [page]);

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  // Filter and sort books
  const filteredBooks = books
    .filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (book.category &&
          book.category.trim().toLowerCase() === selectedCategory.toLowerCase());
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === 'az') return a.title.localeCompare(b.title);
      if (sortOrder === 'za') return b.title.localeCompare(a.title);
      if (sortOrder === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortOrder === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      return 0;
    });

  const groupedBooks = filteredBooks.reduce((acc, book) => {
    const category = (book.category || 'Uncategorized').trim().toLowerCase();
    if (!acc[category]) acc[category] = [];
    acc[category].push(book);
    return acc;
  }, {});

  return (
    <div className="bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764] py-12 px-4 sm:px-6 lg:px-16">
      <h2 className="text-3xl font-bold text-center text-white mb-6">Available Books</h2>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded w-full md:w-1/3"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 rounded w-full md:w-1/4"
        >
          {categoryOptions.map((cat, index) => (
            <option key={index} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="p-2 rounded w-full md:w-1/4"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">Title A-Z</option>
          <option value="za">Title Z-A</option>
        </select>
      </div>

      {/* Book Cards Grouped by Category */}
      {Object.entries(groupedBooks).map(([category, books]) => (
        <div key={category} className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-4 capitalize">
            {category}
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <div
                key={book._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300"
              >
                {book.imageUrl ? (
                  <img
                    src={book.imageUrl}
                    alt={book.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
                  <p className="text-sm text-gray-500 mb-3 capitalize">
                    {book.category}
                  </p>
                  {book.pdfUrl ? (
                    <a
                      href={book.pdfUrl}
                      className="inline-block bg-[#DE5207] text-white px-4 py-2 rounded hover:bg-[#c04606]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📖 Read Online
                    </a>
                  ) : (
                    <span className="text-red-500 text-sm">PDF Not Available</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Pagination Controls */}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={handlePrev}
          disabled={page === 1}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-white font-semibold">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={page === totalPages}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductSection;


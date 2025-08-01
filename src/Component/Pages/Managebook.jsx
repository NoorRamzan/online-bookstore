import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryOptions = [
    'All', 'computer', 'business', 'story book', 'cooking',
    'art', 'health and nutrition', 'philosophy', 'travel', 'physics',
  ];

  const fetchBooks = async () => {
    try {
      const res = await fetch('http://localhost:3001/book/all');
      const data = await res.json();
      if (Array.isArray(data.books)) {
        setBooks(data.books);
        setFilteredBooks(data.books);
      }
    } catch (err) {
      console.error('Failed to fetch books:', err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    let filtered = [...books];

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(
        (book) =>
          book.category?.toLowerCase().trim() ===
          selectedCategory.toLowerCase().trim()
      );
    }

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredBooks(filtered);
  }, [selectedCategory, searchQuery, books]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await fetch(`http://localhost:3001/book/${id}`, { method: 'DELETE' });
        fetchBooks();
      } catch (err) {
        console.error('Error deleting book:', err);
      }
    }
  };

  const handleEdit = (book) => {
    setSelectedBook(book);
    setModalIsOpen(true);
  };

  const handleUpdate = async () => {
    try {
      await fetch(`http://localhost:3001/book/${selectedBook._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedBook),
      });
      setModalIsOpen(false);
      fetchBooks();
    } catch (err) {
      console.error('Error updating book:', err);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6 text-white">Manage Books</h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 rounded w-full sm:w-auto"
          >
            {categoryOptions.map((cat, index) => (
              <option key={index} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search by title or author"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="p-2 rounded w-full sm:w-[300px]"
          />
        </div>

        {/* Table View (Desktop) */}
        <div className="hidden sm:block overflow-x-auto rounded shadow-lg bg-white">
          <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
            <thead className="bg-[#0f4764] text-white sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left font-semibold tracking-wider">Title</th>
                <th className="px-6 py-3 text-left font-semibold tracking-wider">Author</th>
                <th className="px-6 py-3 text-left font-semibold tracking-wider">Category</th>
                <th className="px-6 py-3 text-center font-semibold tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <tr key={book._id} className="hover:bg-gray-100 transition-all">
                    <td className="px-6 py-4">{book.title}</td>
                    <td className="px-6 py-4">{book.author}</td>
                    <td className="px-6 py-4 capitalize">{book.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(book)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(book._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center px-6 py-4 text-gray-500">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card View (Mobile) */}
        <div className="grid sm:hidden gap-4 mt-6">
          {filteredBooks.map((book) => (
            <div key={book._id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-lg">{book.title}</h3>
              <p className="text-gray-700">Author: {book.author}</p>
              <p className="text-gray-700 capitalize">Category: {book.category}</p>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => handleEdit(book)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setModalIsOpen(false)}
          className="bg-white p-6 rounded shadow-md w-[400px] mx-auto mt-20"
        >
          <h2 className="text-xl font-semibold mb-4">Edit Book</h2>
          {selectedBook && (
            <>
              <input
                type="text"
                className="border p-2 w-full mb-2"
                value={selectedBook.title}
                onChange={(e) =>
                  setSelectedBook({ ...selectedBook, title: e.target.value })
                }
              />
              <input
                type="text"
                className="border p-2 w-full mb-2"
                value={selectedBook.author}
                onChange={(e) =>
                  setSelectedBook({ ...selectedBook, author: e.target.value })
                }
              />
              <input
                type="text"
                className="border p-2 w-full mb-4"
                value={selectedBook.category}
                onChange={(e) =>
                  setSelectedBook({ ...selectedBook, category: e.target.value })
                }
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setModalIsOpen(false)}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default ManageBooks;

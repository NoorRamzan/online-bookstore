import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    category: '',
    description: '',
    imageFile: null,
    pdfFile: null,
  });

  const [uploadedBook, setUploadedBook] = useState(null);
  const [userName, setUserName] = useState('Demo User');
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser?.name) setUserName(storedUser.name);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setBook((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!book.imageFile || !book.pdfFile) {
      alert('Both image and PDF files are required!');
      return;
    }

    const formData = new FormData();
    formData.append('title', book.title);
    formData.append('author', book.author);
    formData.append('category', book.category);
    formData.append('description', book.description);
    formData.append('imageFile', book.imageFile);
    formData.append('pdfFile', book.pdfFile);

    try {
      const response = await fetch('http://localhost:3001/book/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        alert('✅ Book uploaded successfully!');
        setUploadedBook(result.book);

        // ✅ Reset form
        setBook({
          title: '',
          author: '',
          category: '',
          description: '',
          imageFile: null,
          pdfFile: null,
        });
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      alert('❌ Upload failed. Please check console for details.');
      console.error('❌ Upload failed:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#355c75] via-[#a2d5db] to-[#0f4764]">
      <aside className="w-64 bg-blue-100 shadow-md">
        <div className="p-6 font-bold text-xl text-[#DE5207]">{userName}</div>
        <nav className="flex flex-col gap-2 p-4 text-gray-700">
          <a href="/dashboard" className="hover:bg-gray-800 p-2 rounded font-semibold text-[#005F77]">Upload Book</a>
          <a href="/manage" className="hover:bg-indigo-100 p-2 rounded">Manage Books</a>
          <a href="/user" className="hover:bg-indigo-100 p-2 rounded">Users</a>
          <a href="/product" className="hover:bg-indigo-100 p-2 rounded">Products</a>
          <button onClick={handleLogout} className="text-left hover:bg-indigo-100 p-2 rounded w-full">Log Out</button>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h1 className="text-2xl font-semibold mb-6 text-white">Upload A Book!</h1>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md space-y-6" encType="multipart/form-data">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="title" value={book.title} onChange={handleChange} placeholder="Book Title" className="border p-2 rounded" required />
            <input name="author" value={book.author} onChange={handleChange} placeholder="Author" className="border p-2 rounded" required />
            <select name="category" value={book.category} onChange={handleChange} className="border p-2 rounded" required>
              <option value="" disabled>Select Category</option>
              <option value="computer">Computer</option>
              <option value="business">Business</option>
              <option value="story Book">Story Books</option>
              <option value="cooking">Cooking</option>
              <option value="art">Art</option>
              <option value="health and Nutrition">Health & Nutrition</option>
              <option value="philosophy">Philosophy</option>
              <option value="Adventure & Action">Adventure & Action</option>
              <option value="General & Literary">General & Literary</option>

              <option value="physics">Physics</option>
            </select>
            <input type="file" name="imageFile" accept="image/*" onChange={handleFileChange} className="border p-2 rounded" required />
          </div>

          <textarea name="description" value={book.description} onChange={handleChange} placeholder="Description" className="w-full border p-2 rounded h-32 resize-none" />
          <input type="file" name="pdfFile" accept="application/pdf" onChange={handleFileChange} className="w-full border p-2 rounded" required />

          <button type="submit" className="bg-[#DE5207] text-white px-6 py-2 rounded hover:bg-[#c04606]">Upload Book</button>
        </form>

       {uploadedBook && (
  <div className="mt-10 bg-white p-6 rounded shadow-md">
    <h2 className="text-xl font-bold mb-4 text-[#0f4764]">📘 Uploaded Book Preview</h2>
    <p><strong>Title:</strong> {uploadedBook.title}</p>
    <p><strong>Author:</strong> {uploadedBook.author}</p>
    <p><strong>Category:</strong> {uploadedBook.category}</p>
    <p><strong>Description:</strong> {uploadedBook.description}</p>

    {uploadedBook.pdfUrl && (
      <div className="mt-6">
        <h3 className="font-semibold text-[#0f4764] mb-2">📖 Read PDF</h3>
        <iframe
          src={uploadedBook.pdfUrl}
          width="100%"
          height="600"
          style={{ border: "1px solid #ccc" }}
          title="PDF Viewer"
        />
        <a
          href={uploadedBook.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-4 text-blue-700 underline"
        >
          ⬇️ Download PDF
        </a>
      </div>
    )}
  </div>
)}

      </main>
    </div>
  );
};

export default Dashboard;

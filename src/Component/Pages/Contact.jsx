import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaUser, FaPhoneAlt, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import Navbar from '../Navbar';
import Footerset from '../Footer';
import Stats from '../Stats';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch('http://localhost:3001/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Something went wrong');
      } else {
        setSuccess(data.message);
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) {
      setError('Failed to send message. Please try again later.');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-blue-200 px-4 py-10">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">

          {/* Left Section */}
          <div className="bg-[#1e3a5f] text-white p-8 w-full md:w-1/3 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  <p>23, Avenue de Paris, 75012 Paris</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaEnvelope />
                  <p>hello@mikechemardin.com</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaUser />
                  <p>mike.chemardin</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaPhoneAlt />
                  <p>+33619530144</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <FaInstagram className="cursor-pointer hover:text-gray-300" />
              <FaTwitter className="cursor-pointer hover:text-gray-300" />
              <FaLinkedin className="cursor-pointer hover:text-gray-300" />
            </div>
          </div>

          {/* Right Section */}
          <div className="p-8 w-full md:w-2/3">
            <h2 className="text-2xl font-semibold text-[#1e3a5f] mb-2">Get in Touch</h2>
            <p className="text-gray-600 mb-6 text-sm">Feel free to drop us a line below!</p>

            {success && <p className="text-green-600 mb-2">{success}</p>}
            {error && <p className="text-red-600 mb-2">{error}</p>}

            <form className="space-y-4" onSubmit={submitHandler}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
              <button
                type="submit"
                className="px-6 py-2 bg-[#DE5207] text-white rounded-full hover:bg-[#d14300] transition-all shadow-md"
              >
                SEND
              </button>
            </form>
          </div>

        </div>
      </div>
      <Stats />
      <Footerset />
    </>
  );
};

export default Contact;

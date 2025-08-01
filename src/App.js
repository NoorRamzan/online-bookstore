import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Toaster } from 'react-hot-toast';

import Navbar from './Component/Navbar';
import Hero from './Component/Hero';
import Hero2 from './Component/Hero2';
import Features from './Component/Features';
import Catagories from './Component/Catagories';

import Auther from './Component/Auther';
import Footerset from './Component/Footer';
import Stats from './Component/Stats';
import CategoryDetail from "./Component/Categorydetail";
import ProtectedRoutes from "./Component/ProtectedRoutes";
import Blogdata from "./Component/Blogdata";
import BlogCard from "./Component/BlogCard";
import BlogDetail from './Component/BlogDetail';
// ✅ New Import
import { SearchProvider } from './Component/SearchContext';

// Pages
import About from './Component/Pages/About';
import Blogs from './Component/Pages/Blogs';
import Contact from './Component/Pages/Contact';
import Dashboard from './Component/Pages/Dasboard';
import Landing from './Component/Pages/Landing';
import Register from './Component/Pages/Register';
import Login from './Component/Pages/Login';
import ManageBook from './Component/Pages/Managebook';
import User from './Component/Pages/User';
import Product from './Component/Pages/Product';

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Hero2 />
      <Features />
      <Catagories />
      <Auther />
      <Footerset />
      
  
       {/* <Stats /> */}
      
    </>
   
  );
}

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <SearchProvider> {/* ✅ Wrap with SearchProvider */}
      <Router>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
          <Route path="/manage" element={<ManageBook />} />
          <Route path="/user" element={<User />} />
          <Route path="/product" element={<Product />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs" element={<Blogdata />} />
           <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/category/:name" element={<CategoryDetail />} />
        </Routes>
      </Router>
    </SearchProvider>
  );
}

export default App;

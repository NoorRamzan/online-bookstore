import { useEffect, useState, useContext } from "react";
import { FaSearch, FaUser } from "react-icons/fa";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import { SearchContext } from './SearchContext'; // Adjust path as needed


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { searchTerm, setSearchTerm } = useContext(SearchContext); // ✅ Correct usage
  const navigate = useNavigate();
   

useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const isAdmin = user?.role === "admin";



  const navLinks = [
    { name: "HOME", path: "/home" },
    { name: "ABOUT", path: "/about" },
    isAdmin && { name: "DASHBOARD", path: "/dashboard" },
    { name: "BLOG", path: "/blogs" },
    { name: "CONTACT US", path: "/contact" },
  ].filter(Boolean);

  const handleSearch = (e) => {
    e.preventDefault();
    if ((searchTerm || "").trim()) {
      navigate("/product"); // Navigate to product page
      setSearchOpen(false);
    }
  };

  return (
    <nav className="bg-[#005F77] text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-3xl md:text-4xl font-bold">📚</span>
          <span className="text-xl md:text-2xl font-bold">BookNook</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className="hover:text-gray-300 px-3 py-2 text-sm lg:text-base"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right-side Icons */}
        <div className="flex items-center space-x-4">
          <button
            className="hover:text-gray-300"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <FaSearch size={18} />
          </button>

          {!user ? (
            <Link to="/register" className="hover:text-gray-300">
              <FaUser size={18} />
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-sm hover:text-gray-300"
            >
              LOGOUT
            </button>
          )}

          <button
            className="md:hidden ml-4"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <RxCross2 size={24} /> : <RxHamburgerMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Input */}
      {searchOpen && (
        <form onSubmit={handleSearch} className="px-4 mt-2 md:flex justify-end">
          <input
            type="text"
            placeholder="Search books or authors..."
            className="w-full md:w-1/3 px-4 py-2 rounded-md outline-none text-black"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-[#004a5f] text-white mt-2 py-2">
          {navLinks.map((item) => (
            <li key={item.name} className="border-b border-[#003d4d]">
              <Link
                to={item.path}
                className="block px-6 py-4 hover:bg-[#003d4d]"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

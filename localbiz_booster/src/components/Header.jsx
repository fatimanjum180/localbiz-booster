// Updated Header.jsx to dynamically show business name from location state
import React from 'react';
import { FiPhone } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import logo from '../assets/logo.org.png';

const Header = () => {
  const location = useLocation();
  const businessName = location?.state?.businessName || 'Tandoori Delight';

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo & Name */}
        <a href="/" className="flex items-center space-x-3">
          <img src={logo} alt="Tandoori Delight Logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold text-[#2b0002] hover:text-orange-600 transition duration-300">
            {businessName}
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700">
          <a href="#about" className="hover:text-orange-600 transition">About</a>
          <a href="#menu" className="hover:text-orange-600 transition">Menu</a>
          <a href="#reviews" className="hover:text-orange-600 transition">Reviews</a>
          <a href="#contact" className="hover:text-orange-600 transition">Contact</a>

          {/* Order Button */}
          <a 
            href="https://wa.me/923001234567?text=Hi!%20I%20want%20to%20order%20some%20tandoori%20food."
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 bg-[#2b0002] hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded flex items-center space-x-2 transition duration-300"
          >
            <FiPhone className="text-white" />
            <span>Order Now</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 scroll-smooth">
      {/* Navbar */}
      <header className="bg-emerald-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold">LocalBiz Booster</div>
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-gray-300 transition">Home</a>
            <a href="#about" className="hover:text-gray-300 transition">About</a>
            <a href="#services" className="hover:text-gray-300 transition">Services</a>
            <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
          </nav>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-emerald-800 px-4 pb-4 space-y-2">
            <a href="#home" className="block text-white">Home</a>
            <a href="#about" className="block text-white">About</a>
            <a href="#services" className="block text-white">Services</a>
            <a href="#contact" className="block text-white">Contact</a>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero */}
        <section 
          id="home"
          className="bg-gradient-to-r from-emerald-500 to-emerald-900 glitter text-white py-20 px-6 text-center md:flex md:items-center md:justify-between md:px-20"
        >
          <div className="md:w-1/2 mb-10 md:mb-0 ">
            <h1 className="text-2xl md:text-6xl font-bold mb-4">Bring Your Business Online – Absolutely Free</h1>
            <p className="italic text-lg md:text-xl mb-6">
              Connect with customers, grow your brand, and succeed in the digital world.
            </p>
            <Link
              to="/form"
              className="bg-white text-emerald-900 py-2 px-6 rounded-lg hover:bg-stone-200 transition duration-300 font-semibold"
            >
              Get Started
            </Link>
          </div>
          <div className="md:w-1/2">
            <img
              src="public/Image/225668598_118b6aa3-3076-4952-af58-422b82174d33-removebg-preview.png" 
              alt="Online Business"
              className="w-full max-w-md mx-auto animate-fadeInUp"
            />
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 px-6 md:px-20 text-center bg-gray-50">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="max-w-3xl mx-auto text-gray-700 text-lg">
            LocalBiz Booster is your all-in-one digital growth partner. We help small and local businesses establish a strong online presence with tools, strategies, and insights tailored to local markets.
          </p>
        </section>

        {/* Services */}
        <section
          id="services"
          className="py-16 px-6 md:px-20 grid gap-12 md:grid-cols-3 text-center bg-white"
        >
          <div className="hover:scale-105 transition-transform duration-300 p-6 shadow-lg rounded-lg bg-emerald-900 text-white">
            <img
              src="public/Image/2-removebg-preview.png"
              alt="Website Setup"
              className="w-20 h-20 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Website Setup</h3>
            <p>Create a professional website to showcase your business online.</p>
          </div>
          <div className="hover:scale-105 transition-transform duration-300 p-6 shadow-lg rounded-lg bg-emerald-900 text-white">
            <img
              src="public/Image/3-removebg-preview.png"
              alt="SEO Optimization"
              className="w-20 h-20 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">SEO Optimization</h3>
            <p>Improve your local search visibility and attract more customers.</p>
          </div>
          <div className="hover:scale-105 transition-transform duration-300 p-6 shadow-lg rounded-lg bg-emerald-900 text-white">
            <img
              src="public/Image/4-removebg-preview.png"
              alt="Analytics"
              className="w-20 h-20 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Analytics</h3>
            <p>Track performance and make smart decisions using real-time data.</p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="bg-emerald-100 py-16 px-6 text-center"
        >
          <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
          <p className="mb-4"> Email: support@localbizbooster.com</p>
          <p className="mb-4">Phone: +92 300 1234567</p>
          <p>Location: Lahore, Pakistan</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-6 text-center">
        <p className="text-sm">&copy; 2025 LocalBiz Booster. All rights reserved.</p>
        <div className="mt-3 space-x-4">
          <a href="#" className="hover:text-gray-300 transition">Facebook</a>
          <a href="#" className="hover:text-gray-300 transition">Twitter</a>
          <a href="#" className="hover:text-gray-300 transition">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;

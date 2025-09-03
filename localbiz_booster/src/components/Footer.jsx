import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const userData = location.state;

  const phone = userData?.phone || "+92 313 4838274";
  const userLocation = userData?.location || "Johar Town, Lahore";

  return (
    <footer className="bg-gradient-to-r from-[#fff1eb] to-[#ace0f9] text-[#141414] py-12 mt-10 rounded-t-3xl shadow-md">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Home Chef</h3>
          <p className="text-sm text-gray-800">
            We bring homemade deliciousness to your doorstep. Fresh, tasty, and made with love.
          </p>

          {/* Social Media */}
          {/* Social Media */}
<div className="flex space-x-4 mt-4">
  <a
    href="https://facebook.com/yourpage"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:scale-110 transition-transform"
  >
    <Facebook size={20} className="text-blue-600" />
  </a>
  <a
    href="https://instagram.com/yourprofile"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:scale-110 transition-transform"
  >
    <Instagram size={20} className="text-pink-600" />
  </a>
  <a
    href="https://twitter.com/yourhandle"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:scale-110 transition-transform"
  >
    <Twitter size={20} className="text-blue-400" />
  </a>
</div>

        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li><a href="#" className="hover:text-black transition">Home</a></li>
            <li><a href="#" className="hover:text-black transition">Menu</a></li>
            <li><a href="#" className="hover:text-black transition">About</a></li>
            <li><a href="#" className="hover:text-black transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <Mail size={16} /> homeChef@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> {phone}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> {userLocation}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-xs text-gray-600 mt-10">
        &copy; {new Date().getFullYear()} Home Chef. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

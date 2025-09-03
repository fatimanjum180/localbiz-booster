import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './glitter.css';

const Form = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    phone: "",
    location: "",
    description: "",
    category: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/form", formData);
      alert("✅ Your data has been saved to the backend!");
    } catch (error) {
      console.error("Error saving data:", error);
      alert("❌ Failed to save data. Please try again.");
      return;
    }

    const routeMap = {
      "Home Chef": "/home-chef",
      "Tailor": "/tailor",
      "Salon": "/salon",
      "Tuition Center": "/tuition-center",
      "Laptop Repair": "/laptop-repair",
      "Photographer": "/photographer",
      "Laundry Service": "/laundry-service",
    };

    const selectedRoute = routeMap[formData.category];

    const commonData = {
      formData,
      presetData: {
        hours: "Mon-Sat: 9AM - 8PM | Sun: 11AM - 6PM",
        rating: "4.8 (120 reviews)",
      },
    };

    if (selectedRoute) {
      if (formData.category === "Salon") {
        navigate(selectedRoute, {
          state: {
            ...commonData,
            presetData: {
              ...commonData.presetData,
              tagline: "Luxury Hair & Beauty Experience",
              services: [
                {
                  id: 1,
                  name: "Signature Haircut",
                  duration: "45 min",
                  price: "PKR 2,500",
                  description: "Precision cut with style consultation",
                  images: ["/Image/signature.jpeg", "/Image/haircut2.jpeg"],
                  benefits: [
                    "Personalized style analysis",
                    "Precision cutting techniques",
                    "Professional styling advice",
                  ],
                },
              ],
            },
          },
        });
      } else if (formData.category === "Home Chef") {
        navigate("/home-chef", {
          state: {
            ...commonData,
            presetData: {
              ...commonData.presetData,
              tagline: "Home-Cooked Goodness, Just a Click Away",
              specialDishes: [
                {
                  id: 1,
                  name: "Chicken Biryani",
                  price: "Rs. 350",
                  description: "Delicious aromatic biryani made with love",
                  images: ["/Image/biryani1.jpg", "/Image/biryani2.jpg"],
                },
                {
                  id: 2,
                  name: "BBQ Platter",
                  price: "Rs. 700",
                  description: "Variety of succulent grilled meats",
                  images: ["/Image/bbq1.jpg", "/Image/bbq2.jpg"],
                },
              ],
              reviews: [
                { id: 1, name: "Ali Raza", comment: "Amazing food and great service!" },
                { id: 2, name: "Fatima Khan", comment: "Best home chef in town." },
              ],
            },
          },
        });
      } else {
        navigate(selectedRoute, { state: commonData });
      }
    } else {
      alert("✅ Business submitted! Page for this category is coming soon.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-emerald-500 to-emerald-900 glitter py-10 px-6 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-xl animate-fadeInUp"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-emerald-900">
          Register Your Business
        </h2>

        {/* Business Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Business Name</label>
          <input
            type="text"
            name="businessName"
            required
            value={formData.businessName}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g., CodeCelix Tech Solutions"
          />
        </div>

        {/* Phone Number */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="03XXXXXXXXX"
          />
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Location</label>
          <input
            type="text"
            name="location"
            required
            value={formData.location}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g., Lahore, Pakistan"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Short Description</label>
          <textarea
            name="description"
            rows="4"
            required
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Tell us briefly about your business..."
          ></textarea>
        </div>

        {/* Business Category */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-1">Business Category</label>
          <select
            name="category"
            required
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="" disabled>Select a category</option>
            <option value="Home Chef">Home Chef</option>
            <option value="Tailor">Tailor</option>
            <option value="Salon">Salon</option>
            <option value="Tuition Center">Tuition Center</option>
            <option value="Laptop Repair">Laptop Repair</option>
            <option value="Photographer">Photographer</option>
            <option value="Laundry Service">Laundry Service</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-emerald-900 text-white py-2 px-4 rounded-md hover:bg-emerald-500 hover:text-emerald-900 transition"
        >
          Submit & Continue
        </button>
      </form>
    </div>
  );
};

export default Form;

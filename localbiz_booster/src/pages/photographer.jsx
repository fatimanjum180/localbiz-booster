import React from "react";
import { useLocation } from "react-router-dom";

const PhotographerPage = () => {
    const location = useLocation();
    // Correct way to access both formData and the direct state
    const { formData = {}, state = {} } = location.state || {};
    // Merge all possible data sources
    const data = { ...state, ...formData };

    return (
        <div className="font-sans text-gray-800 bg-/public/Image/hqdefault.jpg ">
            {/* Navbar */}
            <nav className="bg-black text-white px-6 py-4 shadow-md animate-fade-down">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">{data.businessName || "Photographer"}</h1>
                    <ul className="flex space-x-6">
                        <li><a href="#about" className="hover:text-emerald-400 transition">About</a></li>
                        <li><a href="#services" className="hover:text-emerald-400 transition">Services</a></li>
                        <li><a href="#portfolio" className="hover:text-emerald-400 transition">Portfolio</a></li>
                        <li><a href="#packages" className="hover:text-emerald-400 transition">Packages</a></li>
                    </ul>
                </div>
            </nav>

            {/* Hero */}
            <header className="bg-[url('/public/Image/The_bridge_of_Shepherds_-_Hussaini_Suspension_Bridge.jpg')] bg-cover bg-center h-[60vh] flex items-center justify-center text-center text-white animate-zoom-in">
                <div className="bg-black bg-opacity-50 p-6 rounded">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">Capturing Memories, One Click at a Time</h2>
                    <p className="text-lg md:text-xl">Professional photography for all occasions</p>
                </div>
            </header>

            {/* About Section */}
            <section id="about" className="py-16 px-6 bg-gray-200 animate-fade-in">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-3xl font-bold mb-4 text-center">About Us</h3>
                    <p className="text-lg text-center mb-6">{data.description || "Your trusted photographer for capturing every special moment."}</p>
                    <div className="flex flex-col md:flex-row justify-center gap-10 text-center">
                        <div>
                            <h4 className="font-semibold">Location</h4>
                            <p>{data.location || "N/A"}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Contact</h4>
                            <p>{data.phone || "N/A"}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-16 px-6 bg-white animate-fade-in">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold mb-8 text-center">Our Services</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            "Wedding Shoots",
                            "Birthday Parties",
                            "Corporate Events",
                            "Outdoor Photography",
                            "Studio Shoots",
                            "Product Photography"
                        ].map((service, i) => (
                            <div
                                key={i}
                                className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transform transition hover:-translate-y-1 animate-fade-in"
                            >
                                <h4 className="text-xl font-semibold text-center">{service}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Section */}
            <section id="portfolio" className="py-16 px-6 bg-gray-50 animate-fade-in">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold mb-8 text-center">Portfolio</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            "/public/Image/22.jpeg",
                            "/public/Image/33.jpg",
                            "/public/Image/44.jfif",
                            "/public/Image/55.jfif",
                            "/public/Image/66.jfif",
                            "/public/Image/11.jfif",
                        ].map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`Portfolio ${i + 1}`}
                                className="w-full h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-300 animate-fade-in"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages Section */}
            <section id="packages" className="py-16 px-6 bg-white animate-fade-in">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold mb-8 text-center">Packages</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Basic", price: "$100", features: ["1-hour session", "10 edited photos"] },
                            { name: "Standard", price: "$250", features: ["3-hour session", "30 edited photos", "Online gallery"] },
                            { name: "Premium", price: "$500", features: ["Full-day coverage", "Unlimited edits", "Printed album"] }
                        ].map((pkg, i) => (
                            <div key={i} className="border border-gray-300 p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition animate-fade-in">
                                <h4 className="text-xl font-bold mb-2">{pkg.name}</h4>
                                <p className="text-2xl font-semibold mb-4 text-emerald-600">{pkg.price}</p>
                                <ul className="text-left space-y-2">
                                    {pkg.features.map((f, j) => (
                                        <li key={j}>{f}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white py-6 text-center animate-fade-up">
                <p>&copy; {new Date().getFullYear()} {data.businessName || "Photographer"}. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default PhotographerPage;
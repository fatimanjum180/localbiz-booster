import React from 'react';
import { useLocation } from 'react-router-dom';

function About() {
  const location = useLocation();

  const businessName = location.state?.businessName || "Tandoori Delight";
  const description = location.state?.description || `Welcome to ${businessName} – your neighborhood home chef bringing you the rich, authentic taste of homemade Pakistani food. Every dish is cooked with love, using traditional recipes passed down through generations. No artificial flavors, just pure desi goodness!`;

  return (
    <section id="about" className="py-16 px-6 bg-white text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About {businessName}</h2>
        <p className="text-lg text-gray-700">
          {description}
        </p>
      </div>
    </section>
  );
}

export default About;

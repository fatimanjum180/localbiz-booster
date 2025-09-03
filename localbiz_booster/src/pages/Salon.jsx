
// import React, { useState, useEffect } from 'react';
// import { FiMapPin, FiPhone, FiClock, FiScissors, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
// import { FaWhatsapp } from 'react-icons/fa';

// function Salon() {
//   const [selectedService, setSelectedService] = useState(null);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isAutoScrolling, setIsAutoScrolling] = useState(true);

//   const salonData = {
//     name: "Get Royal Touch in our Salon",
//     tagline: "Luxury Hair & Beauty Experience",
//     phone: "03123456789",
//     location: "Gulberg Heights, Lahore",
//     hours: "Mon-Sat: 9AM - 8PM | Sun: 11AM - 6PM",
//     rating: "4.9 (128 reviews)",
//     description: "Award-winning salon specializing in modern haircuts, coloring, and bridal services. Our master stylists create looks that enhance your natural beauty.",
//     services: [
//       {
//         id: 1,
//         name: "Signature Haircut",
//         duration: "45 min",
//         price: "PKR 2,500",
//         description: "Precision cut with style consultation",
//         images: [
//           "/Image/signature.jpeg",
//           "/Image/haircut2.jpeg",
//           "/Image/signature.jpeg"
//         ],
//         benefits: [
//           "Personalized style analysis",
//           "Precision cutting techniques",
//           "Professional styling advice",
//           "Customized to your face shape"
//         ]
//       },
//       {
//         id: 2,
//         name: "Premium Hair Color",
//         duration: "2-3 hrs",
//         price: "PKR 6,500+",
//         description: "Ammonia-free coloring with Olaplex treatment",
//         images: [
//           "/Image/haircut3.jpeg",
//           "/Image/signature.jpeg"
//         ],
//         benefits: [
//           "Ammonia-free formulas",
//           "Olaplex bond protection",
//           "Vibrant, long-lasting color",
//           "Custom color blending"
//         ]
//       },
//       {
//         id: 3,
//         name: "Bridal Package",
//         duration: "4-5 hrs",
//         price: "PKR 25,000",
//         description: "Complete bridal makeup with trial session",
//         images: [
//           "/Image/bridal.jpeg",
//           "/Image/bridal-2.jpg"
//         ],
//         benefits: [
//           "Free trial session",
//           "HD makeup for photography",
//           "Professional hair styling",
//           "Touch-up kit included"
//         ]
//       }
//     ],
//     team: [
//       {
//         id: 1,
//         name: "Nouman Khan",
//         role: "Master Stylist",
//         specialty: "Balayage & Bridal",
//         img: "/Image/boy.jpeg",
//         experience: "10+ years",
//         bio: "Trained in London and Paris, specializing in modern cutting techniques."
//       },
//       {
//         id: 2,
//         name: "Emal Khan",
//         role: "Color Specialist", 
//         specialty: "Vibrant Fashion Colors",
//         img: "/Image/girl.jpeg",
//         experience: "7+ years",
//         bio: "Certified color expert with a passion for creative transformations."
//       }
//     ],
//     testimonials: [
//       {
//         id: 1,
//         name: "Ayesha R.",
//         review: "Best haircut I've ever had! Anas understood exactly what I wanted.",
//         rating: 5
//       },
//       {
//         id: 2,
//         name: "Zara K.",
//         review: "The color treatment lasted months without fading. Highly recommend!",
//         rating: 5
//       }
//     ]
//   };

  
//   useEffect(() => {
//     if (!isAutoScrolling) return;
    
//     const interval = setInterval(() => {
//       setCurrentImageIndex(prev => 
//         prev === salonData.services[0].images.length - 1 ? 0 : prev + 1
//       );
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [isAutoScrolling]);

//   const nextImage = () => {
//     setCurrentImageIndex(prev => 
//       prev === salonData.services[0].images.length - 1 ? 0 : prev + 1
//     );
//     setIsAutoScrolling(false);
//     setTimeout(() => setIsAutoScrolling(true), 10000);
//   };

//   const prevImage = () => {
//     setCurrentImageIndex(prev => 
//       prev === 0 ? salonData.services[0].images.length - 1 : prev - 1
//     );
//     setIsAutoScrolling(false);
//     setTimeout(() => setIsAutoScrolling(true), 10000);
//   };

//   return (
//     <div className="font-sans text-gray-800">
//       {/* Hero Section with Gradient Background */}
//       <div 
//         className="relative h-screen max-h-[800px] flex items-center justify-center text-white"
//         style={{
//           background: "linear-gradient(to right, #581c87, #9d174d)",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundAttachment: 'fixed'
//         }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//         <div className="relative z-10 text-center px-4">
//           <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
//             {salonData.name}
//           </h1>
//           <p className="text-2xl md:text-4xl mb-10 font-light max-w-3xl mx-auto">
//             {salonData.tagline}
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-6">
//             <a 
//               href="https://wa.me/"
//               className="bg-green-600 hover:bg-green-700 text-white font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
//             >
//               <FaWhatsapp className="mr-3 text-2xl" />
//               Book Your Appointment
//             </a>
//           </div>
//         </div>
//       </div>

      
//       <div className="bg-white shadow-xl py-5 sticky top-0 z-20 border-b border-gray-100">
//         <div className="container mx-auto flex flex-col md:flex-row justify-around items-center">
//           <div className="flex items-center mb-4 md:mb-0">
//             <FiMapPin className="text-pink-600 mr-3 text-xl" />
//             <span className="text-lg">{salonData.location}</span>
//           </div>
//           <div className="flex items-center mb-4 md:mb-0">
//             <FiPhone className="text-pink-600 mr-3 text-xl" />
//             <a href={`tel:${salonData.phone}`} className="hover:text-pink-600 text-lg">{salonData.phone}</a>
//           </div>
//           <div className="flex items-center">
//             <FiClock className="text-pink-600 mr-3 text-xl" />
//             <span className="text-lg">{salonData.hours}</span>
//           </div>
//         </div>
//       </div>

//       <section className="py-24 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-20">
//             <h2 className="text-5xl font-bold mb-6">
//               Our Signature Services
//             </h2>
//             <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
//           </div>
          
          
//           <div className="mb-32">
//             <div className="flex flex-col lg:flex-row gap-16 items-center">
              
//               <div className="lg:w-1/2 relative group">
//                 <div className="relative h-[500px] w-full overflow-hidden rounded-3xl shadow-2xl">
//                   {salonData.services[0].images.map((img, index) => (
//                     <img 
//                       key={index}
//                       src={img}
//                       alt={`Haircut style ${index + 1}`}
//                       className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
//                     />
//                   ))}
//                   <button 
//                     onClick={prevImage}
//                     className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
//                   >
//                     <FiChevronLeft className="text-3xl" />
//                   </button>
//                   <button 
//                     onClick={nextImage}
//                     className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
//                   >
//                     <FiChevronRight className="text-3xl" />
//                   </button>
//                 </div>
//                 <div className="flex justify-center mt-6 space-x-3">
//                   {salonData.services[0].images.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => {
//                         setCurrentImageIndex(index);
//                         setIsAutoScrolling(false);
//                         setTimeout(() => setIsAutoScrolling(true), 10000);
//                       }}
//                       className={`w-4 h-4 rounded-full transition-all ${currentImageIndex === index ? 'bg-pink-600 w-8' : 'bg-gray-300'}`}
//                     />
//                   ))}
//                 </div>
//               </div>
              
              
//               <div className="lg:w-1/2">
//                 <div className="bg-pink-600 text-white inline-block px-5 py-2 rounded-full text-sm mb-5 uppercase tracking-wider font-bold">
//                   Most Popular
//                 </div>
//                 <h3 className="text-4xl font-bold mb-6 text-gray-800">
//                   Signature Haircut
//                 </h3>
//                 <div className="flex items-center mb-8">
//                   <span className="text-3xl font-bold text-pink-600">PKR 2,500</span>
//                   <span className="mx-6 text-gray-400 text-xl">|</span>
//                   <span className="text-xl text-gray-600">{salonData.services[0].duration}</span>
//                 </div>
//                 <p className="text-xl text-gray-700 mb-8 leading-relaxed">
//                   {salonData.services[0].description}
//                 </p>
//                 <ul className="space-y-4 mb-10">
//                   {salonData.services[0].benefits.map((benefit, index) => (
//                     <li key={index} className="flex items-start">
//                       <svg className="w-7 h-7 text-pink-500 mt-0.5 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
//                       </svg>
//                       <span className="text-lg">{benefit}</span>
//                     </li>
//                   ))}
//                 </ul>
//                 <div className="flex space-x-6">
//                   <a 
//                     href="https://wa.me/"
//                     className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
//                   >
//                     <FaWhatsapp className="mr-3 text-2xl" />
//                     Book Now
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>

          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
//             {salonData.services.slice(1).map(service => (
//               <div key={service.id} className="bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group">
//                 <div className="relative h-80 overflow-hidden">
//                   <img 
//                     src={service.images[0]} 
//                     alt={service.name}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
//                 </div>
//                 <div className="p-10">
//                   <h3 className="text-3xl font-bold mb-4">{service.name}</h3>
//                   <div className="flex items-center mb-6">
//                     <span className="text-2xl font-bold text-pink-600">{service.price}</span>
//                     <span className="mx-5 text-gray-400 text-xl">|</span>
//                     <span className="text-xl text-gray-600">{service.duration}</span>
//                   </div>
//                   <p className="text-xl text-gray-700 mb-8">{service.description}</p>
//                   <div className="flex space-x-6">
//                     <a 
//                       href="https://wa.me/"
//                       className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
//                     >
//                       <FaWhatsapp className="mr-2" />
//                       Book Now
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

      
//       <section className="py-24 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-20">
//             <h2 className="text-5xl font-bold mb-6">
//               Our Master Stylists
//             </h2>
//             <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
//             {salonData.team.map(member => (
//               <div key={member.id} className="bg-white rounded-3xl overflow-hidden shadow-xl">
//                 <div className="flex flex-col md:flex-row h-full">
//                   <div className="md:w-2/5">
//                     <img 
//                       src={member.img} 
//                       alt={member.name}
//                       className="w-full h-full max-h-96 object-cover"
//                     />
//                   </div>
//                   <div className="md:w-3/5 p-10 flex flex-col justify-center">
//                     <div className="flex justify-between items-start mb-6">
//                       <div>
//                         <h3 className="text-3xl font-bold">{member.name}</h3>
//                         <p className="text-pink-600 font-bold text-xl">{member.role}</p>
//                       </div>
//                       <span className="bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-bold">
//                         {member.experience}
//                       </span>
//                     </div>
//                     <div className="mb-6">
//                       <span className="font-bold text-lg">Specialty:</span> {member.specialty}
//                     </div>
//                     <p className="text-gray-700 text-lg mb-8">{member.bio}</p>
//                     <a 
//                       href="https://wa.me/"
//                       className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 self-start"
//                     >
//                       <FaWhatsapp className="mr-2" />
//                       Book Appointment
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

      
//       <section className="py-24 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-20">
//             <h2 className="text-5xl font-bold mb-6">
//               Client Experiences
//             </h2>
//             <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
//             {salonData.testimonials.map(testimonial => (
//               <div key={testimonial.id} className="bg-gray-50 p-12 rounded-3xl shadow-lg">
//                 <div className="flex items-center mb-6">
//                   <div className="flex text-yellow-400 mr-4">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <FiStar key={i} className="fill-current w-6 h-6" />
//                     ))}
//                   </div>
//                 </div>
//                 <p className="text-xl text-gray-700 italic mb-8 leading-relaxed">"{testimonial.review}"</p>
//                 <p className="font-bold text-lg">— {testimonial.name}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

      
//       <section className="py-24 bg-gradient-to-r from-purple-900 to-pink-800 text-white">
//         <div className="container mx-auto px-6 text-center">
//           <h2 className="text-5xl font-bold mb-6">
//             Ready for Your Transformation?
//           </h2>
//           <p className="text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
//             Book your appointment today and experience luxury hair care from our award-winning stylists
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-6">
//             <a 
//               href="https://wa.me/"
//               className="bg-white hover:bg-gray-100 text-pink-600 font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
//             >
//               <FaWhatsapp className="mr-3 text-2xl" />
//               WhatsApp Booking
//             </a>
//             <a 
//               href={`tel:${salonData.phone}`}
//               className="border-2 border-white hover:bg-white/10 text-white font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 text-lg"
//             >
//               <FiPhone className="mr-3 text-2xl" />
//               Call Now
//             </a>
//           </div>
//         </div>
//       </section>

      
//       {selectedService && (
//         <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6">
//           <div className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl">
//             <div className="grid grid-cols-1 lg:grid-cols-2">
//               <div className="h-96 lg:h-full">
//                 <img 
//                   src={selectedService.images[0]} 
//                   alt={selectedService.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="p-10">
//                 <h3 className="text-4xl font-bold mb-4">{selectedService.name}</h3>
//                 <div className="flex items-center mb-8">
//                   <span className="text-3xl font-bold text-pink-600">{selectedService.price}</span>
//                   <span className="mx-6 text-gray-400 text-xl">|</span>
//                   <span className="text-xl text-gray-600">{selectedService.duration}</span>
//                 </div>
//                 <p className="text-xl text-gray-700 mb-8 leading-relaxed">{selectedService.description}</p>
//                 <ul className="space-y-4 mb-10">
//                   {selectedService.benefits.map((benefit, index) => (
//                     <li key={index} className="flex items-start">
//                       <svg className="w-7 h-7 text-pink-500 mt-0.5 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
//                       </svg>
//                       <span className="text-lg">{benefit}</span>
//                     </li>
//                   ))}
//                 </ul>
//                 <div className="flex justify-end space-x-6">
//                   <button 
//                     onClick={() => setSelectedService(null)}
//                     className="px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-100 text-lg font-medium"
//                   >
//                     Close
//                   </button>
//                   <a 
//                     href="https://wa.me/"
//                     className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold"
//                   >
//                     <FaWhatsapp className="mr-2 text-xl" />
//                     Book Service
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Salon;
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiMapPin, FiPhone, FiClock, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

function Salon() {
  const location = useLocation();
  const { formData, presetData } = location.state || {};
  
  const [selectedService, setSelectedService] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  // Merge form data with preset salon data
  const salonData = {
    name: formData?.businessName || "Get Royal Touch in our Salon",
    tagline: presetData?.tagline || "Luxury Hair & Beauty Experience",
    phone: formData?.phone || "03123456789",
    location: formData?.location || "Gulberg Heights, Lahore",
    hours: presetData?.hours || "Mon-Sat: 9AM - 8PM | Sun: 11AM - 6PM",
    rating: presetData?.rating || "4.9 (128 reviews)",
    description: formData?.description || "Award-winning salon specializing in modern haircuts, coloring, and bridal services. Our master stylists create looks that enhance your natural beauty.",
    services: presetData?.services || [
      {
        id: 1,
        name: "Signature Haircut",
        duration: "45 min",
        price: "PKR 2,500",
        description: "Precision cut with style consultation",
        images: [
          "/Image/signature.jpeg",
          "/Image/haircut2.jpeg",
          "/Image/signature.jpeg"
        ],
        benefits: [
          "Personalized style analysis",
          "Precision cutting techniques",
          "Professional styling advice",
          "Customized to your face shape"
        ]
      },
      {
        id: 2,
        name: "Premium Hair Color",
        duration: "2-3 hrs",
        price: "PKR 6,500+",
        description: "Ammonia-free coloring with Olaplex treatment",
        images: [
          "/Image/haircut3.jpeg",
          "/Image/signature.jpeg"
        ],
        benefits: [
          "Ammonia-free formulas",
          "Olaplex bond protection",
          "Vibrant, long-lasting color",
          "Custom color blending"
        ]
      },
      {
        id: 3,
        name: "Bridal Package",
        duration: "4-5 hrs",
        price: "PKR 25,000",
        description: "Complete bridal makeup with trial session",
        images: [
          "/Image/bridal.jpeg",
          "/Image/bridal-2.jpg"
        ],
        benefits: [
          "Free trial session",
          "HD makeup for photography",
          "Professional hair styling",
          "Touch-up kit included"
        ]
      }
    ],
    team: [
      {
        id: 1,
        name: "Nouman Khan",
        role: "Master Stylist",
        specialty: "Balayage & Bridal",
        img: "/Image/boy.jpeg",
        experience: "10+ years",
        bio: "Trained in London and Paris, specializing in modern cutting techniques."
      },
      {
        id: 2,
        name: "Emal Khan",
        role: "Color Specialist", 
        specialty: "Vibrant Fashion Colors",
        img: "/Image/girl.jpeg",
        experience: "7+ years",
        bio: "Certified color expert with a passion for creative transformations."
      }
    ],
    testimonials: [
      {
        id: 1,
        name: "Ayesha R.",
        review: "Best haircut I've ever had! Anas understood exactly what I wanted.",
        rating: 5
      },
      {
        id: 2,
        name: "Zara K.",
        review: "The color treatment lasted months without fading. Highly recommend!",
        rating: 5
      }
    ]
  };

  useEffect(() => {
    if (!isAutoScrolling || !salonData.services[0]?.images) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => 
        prev === salonData.services[0].images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoScrolling, salonData.services]);

  const nextImage = () => {
    if (!salonData.services[0]?.images) return;
    setCurrentImageIndex(prev => 
      prev === salonData.services[0].images.length - 1 ? 0 : prev + 1
    );
    setIsAutoScrolling(false);
    setTimeout(() => setIsAutoScrolling(true), 10000);
  };

  const prevImage = () => {
    if (!salonData.services[0]?.images) return;
    setCurrentImageIndex(prev => 
      prev === 0 ? salonData.services[0].images.length - 1 : prev - 1
    );
    setIsAutoScrolling(false);
    setTimeout(() => setIsAutoScrolling(true), 10000);
  };

  const generateWhatsAppLink = (serviceName = "") => {
    const message = `Hi ${salonData.name}, I saw your profile on Local Business Hub and would like to ${
      serviceName ? `book the ${serviceName} service.` : "inquire about your services."
    }`;
    return `https://wa.me/${salonData.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Business Info Header */}
      {formData && (
        <div className="bg-white py-6 shadow-md border-b border-gray-200">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl font-bold mb-4 text-center text-pink-600">
              Your Business Profile
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-semibold">Business Name:</p>
                <p className="truncate">{formData.businessName}</p>
              </div>
              <div>
                <p className="font-semibold">Contact:</p>
                <a href={`tel:${formData.phone}`} className="hover:text-pink-600">
                  {formData.phone}
                </a>
              </div>
              <div>
                <p className="font-semibold">Location:</p>
                <p className="truncate">{formData.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div 
        className="relative h-screen max-h-[800px] flex items-center justify-center text-white"
        style={{
          background: "linear-gradient(to right, #581c87, #9d174d)",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            {salonData.name}
          </h1>
          <p className="text-2xl md:text-4xl mb-10 font-light max-w-3xl mx-auto">
            {salonData.tagline}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href={generateWhatsAppLink()}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
            >
              <FaWhatsapp className="mr-3 text-2xl" />
              Book Your Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Contact Info Bar */}
      <div className="bg-white shadow-xl py-5 sticky top-0 z-20 border-b border-gray-100">
        <div className="container mx-auto flex flex-col md:flex-row justify-around items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <FiMapPin className="text-pink-600 mr-3 text-xl" />
            <span className="text-lg">{salonData.location}</span>
          </div>
          <div className="flex items-center mb-4 md:mb-0">
            <FiPhone className="text-pink-600 mr-3 text-xl" />
            <a href={`tel:${salonData.phone}`} className="hover:text-pink-600 text-lg">
              {salonData.phone}
            </a>
          </div>
          <div className="flex items-center">
            <FiClock className="text-pink-600 mr-3 text-xl" />
            <span className="text-lg">{salonData.hours}</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">
              Our Signature Services
            </h2>
            <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
          </div>
          
          {/* Featured Service */}
          {salonData.services[0] && (
            <div className="mb-32">
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                {/* Image Gallery */}
                <div className="lg:w-1/2 relative group">
                  <div className="relative h-[500px] w-full overflow-hidden rounded-3xl shadow-2xl">
                    {salonData.services[0].images.map((img, index) => (
                      <img 
                        key={index}
                        src={img}
                        alt={`${salonData.services[0].name} ${index + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                      />
                    ))}
                    <button 
                      onClick={prevImage}
                      className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <FiChevronLeft className="text-3xl" />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <FiChevronRight className="text-3xl" />
                    </button>
                  </div>
                  <div className="flex justify-center mt-6 space-x-3">
                    {salonData.services[0].images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentImageIndex(index);
                          setIsAutoScrolling(false);
                          setTimeout(() => setIsAutoScrolling(true), 10000);
                        }}
                        className={`w-4 h-4 rounded-full transition-all ${currentImageIndex === index ? 'bg-pink-600 w-8' : 'bg-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Service Details */}
                <div className="lg:w-1/2">
                  <div className="bg-pink-600 text-white inline-block px-5 py-2 rounded-full text-sm mb-5 uppercase tracking-wider font-bold">
                    Most Popular
                  </div>
                  <h3 className="text-4xl font-bold mb-6 text-gray-800">
                    {salonData.services[0].name}
                  </h3>
                  <div className="flex items-center mb-8">
                    <span className="text-3xl font-bold text-pink-600">{salonData.services[0].price}</span>
                    <span className="mx-6 text-gray-400 text-xl">|</span>
                    <span className="text-xl text-gray-600">{salonData.services[0].duration}</span>
                  </div>
                  <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                    {salonData.services[0].description}
                  </p>
                  <ul className="space-y-4 mb-10">
                    {salonData.services[0].benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-7 h-7 text-pink-500 mt-0.5 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                        </svg>
                        <span className="text-lg">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex space-x-6">
                    <a 
                      href={generateWhatsAppLink(salonData.services[0].name)}
                      className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
                    >
                      <FaWhatsapp className="mr-3 text-2xl" />
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {salonData.services.slice(1).map(service => (
              <div key={service.id} className="bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group">
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={service.images[0]} 
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-10">
                  <h3 className="text-3xl font-bold mb-4">{service.name}</h3>
                  <div className="flex items-center mb-6">
                    <span className="text-2xl font-bold text-pink-600">{service.price}</span>
                    <span className="mx-5 text-gray-400 text-xl">|</span>
                    <span className="text-xl text-gray-600">{service.duration}</span>
                  </div>
                  <p className="text-xl text-gray-700 mb-8">{service.description}</p>
                  <div className="flex space-x-6">
                    <a 
                      href={generateWhatsAppLink(service.name)}
                      className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      <FaWhatsapp className="mr-2" />
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">
              Our Master Stylists
            </h2>
            <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {salonData.team.map(member => (
              <div key={member.id} className="bg-white rounded-3xl overflow-hidden shadow-xl">
                <div className="flex flex-col md:flex-row h-full">
                  <div className="md:w-2/5">
                    <img 
                      src={member.img} 
                      alt={member.name}
                      className="w-full h-full max-h-96 object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-10 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-3xl font-bold">{member.name}</h3>
                        <p className="text-pink-600 font-bold text-xl">{member.role}</p>
                      </div>
                      <span className="bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-bold">
                        {member.experience}
                      </span>
                    </div>
                    <div className="mb-6">
                      <span className="font-bold text-lg">Specialty:</span> {member.specialty}
                    </div>
                    <p className="text-gray-700 text-lg mb-8">{member.bio}</p>
                    <a 
                      href={generateWhatsAppLink(`appointment with ${member.name}`)}
                      className="inline-flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 self-start"
                    >
                      <FaWhatsapp className="mr-2" />
                      Book Appointment
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">
              Client Experiences
            </h2>
            <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {salonData.testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-gray-50 p-12 rounded-3xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400 mr-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar key={i} className="fill-current w-6 h-6" />
                    ))}
                  </div>
                </div>
                <p className="text-xl text-gray-700 italic mb-8 leading-relaxed">"{testimonial.review}"</p>
                <p className="font-bold text-lg">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-900 to-pink-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready for Your Transformation?
          </h2>
          <p className="text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Book your appointment today and experience luxury hair care from our award-winning stylists
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href={generateWhatsAppLink()}
              className="bg-white hover:bg-gray-100 text-pink-600 font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
            >
              <FaWhatsapp className="mr-3 text-2xl" />
              WhatsApp Booking
            </a>
            <a 
              href={`tel:${salonData.phone}`}
              className="border-2 border-white hover:bg-white/10 text-white font-bold py-5 px-12 rounded-full inline-flex items-center justify-center transition-all duration-300 transform hover:scale-105 text-lg"
            >
              <FiPhone className="mr-3 text-2xl" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-96 lg:h-full">
                <img 
                  src={selectedService.images[0]} 
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-10">
                <h3 className="text-4xl font-bold mb-4">{selectedService.name}</h3>
                <div className="flex items-center mb-8">
                  <span className="text-3xl font-bold text-pink-600">{selectedService.price}</span>
                  <span className="mx-6 text-gray-400 text-xl">|</span>
                  <span className="text-xl text-gray-600">{selectedService.duration}</span>
                </div>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">{selectedService.description}</p>
                <ul className="space-y-4 mb-10">
                  {selectedService.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-7 h-7 text-pink-500 mt-0.5 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span className="text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end space-x-6">
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-100 text-lg font-medium"
                  >
                    Close
                  </button>
                  <a 
                    href={generateWhatsAppLink(selectedService.name)}
                    className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold"
                  >
                    <FaWhatsapp className="mr-2 text-xl" />
                    Book Service
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Salon;
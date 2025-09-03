import React from 'react';

const menuItems = [
  {
    name: "Chicken Biryani",
    price: "Rs. 350",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBj7aTudwJxT1s12s70rGlkA_lG1Vj4hrhIORunS9VzbpxNw1hqHKIXkAkhgs7Vw5dHCOIxG7e3Ek_VdBsSTHGp4olyZOFp0UUB3oVnyeCmqzWNFB4PLijGxSZQfGapwRG6eCCnDWVlqZV2XFNVlW4NM69gDFH5cbTuhCdkwG6o7EfASLC9wjD5hRPyz_-AXaqo97zA4_Qy0rNU_Sj4EeOq1GbCdoeNKluh-5pc7SUoEZDcXLCEvPq9jkEW1TMBarXj4LcX2dbbA0E",
  },
  {
    name: "BBQ Platter",
    price: "Rs. 700",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC4CWk6NXkdBwk41EHeCvbzPxRdgj59EnK4RVD05wDIhI1bKckoPeGr_yMT_6wWZrgaeQ7Emct4izs5jH03zgsHWlRp__6Q3LMWNdYvmkEeAQ_0y1931OL44pd3RYjhFeXj56QOMDhUGJpQYGCq2KNQ2f7w1jEh9oibYF9V33Hq3PSBcUYgNBPec5v_52BGOX1Tg0CSSckRYYMM5XCRYXxpAxouWJuOGy_ZOVzBJplVCoxyr3kyuGfEz4ohd-_YXFY9vjVUJ1g4Xlg",
  },
  {
    name: "Chicken Karahi",
    price: "Rs. 600",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBh58yzP3Q4rg8SnErn7zrRv5TTyYmrQq35C7EO85n7whVJ5SXERoQYFF4Uh-M-w4Tp_yu3lHHfsbhfT6frh0or3eUp6fEQgnI2nN39VLMSmCyQ9aKjAt8z6O-c8zrGhIwALJgXfARrpwP4YWpzLm97AJYknN5qICy0mAeRr6v8iLXym6xbGB2GtAD-S24FPcCpBm8yk0KUn_1edRtyET20ifg7PICGB9e0Aw79NRVclS7u28WKzEPcGMIJcLDkaS4_Vftx-C06fBk",
  },
   {
    name: "Daal Mash",
    price: "Rs. 250",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkkPTFVJooMJqhwhcs0tYweY5FymyEFGy0HQ&s",
  },
  {
    name: "Mixed Sabzi",
    price: "Rs. 220",
    image: "https://sandhyahariharan.co.uk/wp-content/uploads/2025/02/mixed-veg-sabzi-5.jpg",
  },
  {
    name: "Beans",
    price: "Rs. 200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3dfJZEHsOMi7BHC50XS4auW8XR9XKelJ7Wg&s",
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-10 bg-gray-50 px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#141414]">Our Menu</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
          >
            <div className="overflow-hidden aspect-square">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-[#141414]">{item.name}</h3>
              <p className="text-sm text-neutral-500 mt-1">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;

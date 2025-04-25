import React from "react";
import CategoryOne from "../assets/CategoryOne.jpg";
import CategoryTwo from "../assets/CategoryTwo.jpeg";
import CategoryThree from "../assets/CategoryThree.jpg";
import CategoryFour from "../assets/CategoryFour.avif";
import CategoryFive from "../assets/CategoryFive.jpeg";

const categories = [
  { title: "Sun Out In Night", image: CategoryOne },
  { title: "Moon Light Vibes", image: CategoryTwo },
  { title: "Rainy Day Special", image: CategoryThree },
  { title: "Cozy Morning", image: CategoryFour },
  { title: "Midnight Cravings", image: CategoryFive },
];

function Category() {
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-3xl sm:text-4xl mb-10">
        Choose Your <span className="text-pink-500">Category</span>
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="relative">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute top-2 right-2 bg-pink-500 text-white text-xs px-3 py-1 rounded-full shadow-md">
                24/7
              </div>
            </div>
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold mb-1">{cat.title}</h2>
              <p className="text-gray-500 mb-4">Order anytime, anywhere</p>
              <button className="px-6 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-base font-medium shadow hover:shadow-md transition-all duration-300">
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;

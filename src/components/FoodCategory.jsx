import React from "react";
import { Categories } from "../Food/FoodData";

function FoodCategory() {
  return (
    <div className="bg-white py-12">
      <div className="max-w-[1140px] mx-auto px-4">
        
       
        <h1 className="text-pink-500 font-bold text-4xl text-center mb-8">
          Top Rated Menu Items
        </h1>
        
       
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Categories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg p-6 flex flex-col justify-center items-center shadow-md hover:scale-105 hover:shadow-lg transition duration-300"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-20 h-20 object-cover mb-4 cursor-pointer"
              />
              <h2 className="font-bold text-lg md:text-xl text-center cursor-pointer">
                {category.name}
              </h2>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default FoodCategory;

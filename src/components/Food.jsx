import React, { useState } from "react";
import { Data } from "../Food/FoodData";

function Food() {
  const [food, setFood] = useState(Data);

  const filterCategory = (category) => {
    setFood(Data.filter((item) => item.Category === category));
  };

  const filterPrice = (price) => {
    setFood(Data.filter((item) => item.price === price));
  };

  return (
    <div className="max-w-[1140px] mx-auto px-4 py-12">
     
      <h1 className="text-pink-500 font-bold text-4xl text-center mb-8">
        Top Rated Menu Items
      </h1>

   
      <div className="mb-8 space-y-6">
        
        <div>
          <p className="font-bold text-pink-500 text-2xl mb-2">Filter Type</p>
          <div className="flex flex-wrap gap-2">
            {["All", "Burger", "pizza", "Salad", "fries","Chow min","Meat Box", "pasta"].map(
              (type) => (
                <button
                  key={type}
                  onClick={() => (type === "All" ? setFood(Data) : filterCategory(type))}
                  className="border border-orange-600 text-orange-500 hover:bg-orange-600 hover:text-white px-3 py-1 rounded transition"
                >
                  {type}
                </button>
              )
            )}
          </div>
        </div>

    
        <div>
          <p className="font-bold text-pink-500 text-2xl mb-2">Filter Prices</p>
          <div className="flex gap-2">
            {["$", "$$", "$$$", "$$$$"].map((price) => (
              <button
                key={price}
                onClick={() => filterPrice(price)}
                className="border border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-3 py-1 rounded-md transition"
              >
                {price}
              </button>
            ))}
          </div>
        </div>
      </div>

     
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {food.map((item, index) => (
          <div
            key={index}
            className="border shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300 rounded-lg overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[200px] object-cover"
            />
            <div className="flex justify-between items-center px-4 py-2 bg-white">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <span className="text-pink-600 font-medium">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Food;
